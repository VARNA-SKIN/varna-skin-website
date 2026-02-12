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
    const { clinic_id, doctor_id, date, time } = await req.json();

    // Validation
    if (!clinic_id || !doctor_id || !date || !time) {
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

    if (orgError || !org) {
      return new Response(
        JSON.stringify({ error: "Invalid clinic_id" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Convert time from 12-hour to 24-hour format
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

    // Check time slot conflict using RPC function
    const { data: hasConflict } = await supabase.rpc("check_time_slot_conflict", {
      p_doctor_id: doctor_id,
      p_appointment_date: date,
      p_appointment_time: appointment_time,
      p_duration: 30,
      p_appointment_id: null,
    });

    const available = !hasConflict;

    return new Response(
      JSON.stringify({
        available,
        message: available ? "Slot available" : "Slot not available",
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

