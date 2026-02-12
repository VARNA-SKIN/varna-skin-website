import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Parse request body
    const {
      clinic_id,
      doctor_id,
      name,
      email,
      phone,
      gender,
      treatment,
      date,
      time,
    } = await req.json();

    // Validation
    if (!clinic_id || !doctor_id || !name || !phone || !gender || !treatment || !date || !time) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Get organization_id from slug
    const { data: org, error: orgError } = await supabase
      .from("organizations")
      .select("id")
      .eq("slug", clinic_id)
      .single();

    if (orgError) {
      console.error("Organization lookup error:", JSON.stringify(orgError, null, 2));
      return new Response(
        JSON.stringify({ 
          success: false,
          error: "Invalid clinic_id",
          message: orgError.message || "Organization not found",
          details: `Clinic ID '${clinic_id}' not found in database`
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (!org || !org.id) {
      return new Response(
        JSON.stringify({ 
          success: false,
          error: "Invalid clinic_id",
          message: `Organization with slug '${clinic_id}' not found`
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const organization_id = org.id;

    // Convert time from 12-hour to 24-hour format (e.g., "10:00 AM" -> "10:00")
    const convertTo24Hour = (time12h: string): string => {
      const [timePart, period] = time12h.split(" ");
      const [hours, minutes] = timePart.split(":");
      let hour24 = parseInt(hours);
      
      if (period === "PM" && hour24 !== 12) {
        hour24 += 12;
      } else if (period === "AM" && hour24 === 12) {
        hour24 = 0;
      }
      
      return `${hour24.toString().padStart(2, "0")}:${minutes}`;
    };

    const appointment_time = convertTo24Hour(time);

    // Check time slot conflict
    const { data: hasConflict } = await supabase.rpc("check_time_slot_conflict", {
      p_doctor_id: doctor_id,
      p_appointment_date: date,
      p_appointment_time: appointment_time,
      p_duration: 30,
      p_appointment_id: null,
    });

    if (hasConflict) {
      return new Response(
        JSON.stringify({ error: "Time slot not available" }),
        {
          status: 409,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Lookup or create patient
    const { data: existingPatient, error: lookupError } = await supabase
      .from("patients")
      .select("id")
      .eq("organization_id", organization_id)
      .eq("phone", phone)
      .maybeSingle();
    
    // If lookup error (not just "not found"), log it
    if (lookupError && lookupError.code !== 'PGRST116') {
      console.error("Patient lookup error:", JSON.stringify(lookupError, null, 2));
    }

    let patient_id: string;

    if (existingPatient) {
      patient_id = existingPatient.id;
    } else {
      // Split name into first_name and last_name
      const nameParts = name.trim().split(" ");
      const first_name = nameParts[0] || "";
      const last_name = nameParts.slice(1).join(" ") || "";

      // Create new patient
      // Note: Database requires either date_of_birth OR age, and gender is required
      const { data: newPatient, error: patientError } = await supabase
        .from("patients")
        .insert([
          {
            organization_id,
            first_name,
            last_name,
            phone,
            email: email || null,
            age: 30, // Default age (can be updated later by clinic staff)
            gender: gender, // Gender from form (Male, Female, Other)
          },
        ])
        .select("id")
        .single();

      if (patientError) {
        console.error("Patient creation error:", JSON.stringify(patientError, null, 2));
        console.error("Patient data attempted:", {
          organization_id,
          first_name,
          last_name,
          phone,
          email: email || null,
          age: 30,
        });
        
        // Return detailed error for debugging
        return new Response(
          JSON.stringify({ 
            success: false,
            error: "Failed to create patient",
            message: patientError.message || "Database error",
            details: patientError.details || patientError.hint || patientError.code || "Unknown error",
            full_error: patientError
          }),
          {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      if (!newPatient) {
        return new Response(
          JSON.stringify({ error: "Failed to create patient - no data returned" }),
          {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      patient_id = newPatient.id;
    }

    // Create appointment
    const { data: appointment, error: appointmentError } = await supabase
      .from("appointments")
      .insert([
        {
          organization_id,
          doctor_id,
          patient_id,
          appointment_date: date,
          appointment_time: appointment_time,
          duration: 30,
          status: "scheduled",
          reason: treatment,
          source: "website",
          booking_metadata: {
            booked_at: new Date().toISOString(),
            source_url: req.headers.get("referer") || "unknown",
            user_agent: req.headers.get("user-agent") || "unknown",
            ip_address: req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "unknown",
          },
        },
      ])
      .select("id")
      .single();

    if (appointmentError || !appointment) {
      return new Response(
        JSON.stringify({ error: "Failed to create appointment" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Success response
    return new Response(
      JSON.stringify({
        success: true,
        appointment_id: appointment.id,
        message: "Appointment booked successfully",
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

