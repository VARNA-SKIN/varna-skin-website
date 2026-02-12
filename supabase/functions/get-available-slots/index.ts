import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Helpers
const parseTimeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

const minutesTo24h = (minutes: number): string => {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
};

const to12h = (time24: string): string => {
  const [h, m] = time24.split(":");
  const hour24 = parseInt(h);
  const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
  const period = hour24 >= 12 ? "PM" : "AM";
  return `${hour12}:${m} ${period}`;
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

    // Parse query parameters
    const url = new URL(req.url);
    const clinic_id = url.searchParams.get("clinic_id") || "varna-skin";
    const doctor_id = url.searchParams.get("doctor_id");
    const date = url.searchParams.get("date");

    // Validation
    if (!doctor_id || !date) {
      return new Response(
        JSON.stringify({ error: "Missing required parameters: doctor_id and date" }),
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

    const organization_id = org.id;

    // Determine day of week (0 Sunday - 6 Saturday)
    const dayOfWeek = new Date(date + "T00:00:00").getUTCDay();

    // First, check for daily override in doctor_time_slots (takes precedence for time windows)
    const { data: dailyOverride, error: dailyError } = await supabase
      .from("doctor_time_slots")
      .select("start_time, end_time, is_available, max_appointments")
      .eq("doctor_id", doctor_id)
      .eq("organization_id", organization_id)
      .eq("slot_date", date)
      .maybeSingle();

    // Always fetch weekly schedule (provides slot_duration and defaults)
    const { data: weeklySchedule, error: scheduleError } = await supabase
      .from("doctor_schedules")
      .select(
        "start_time, end_time, slot_duration, break_start_time, break_end_time, is_available"
      )
      .eq("doctor_id", doctor_id)
      .eq("organization_id", organization_id)
      .eq("day_of_week", dayOfWeek)
      .maybeSingle();

    if (scheduleError) {
      console.error("Error fetching weekly schedule:", scheduleError);
      return new Response(
        JSON.stringify({ error: "Failed to load doctor schedule" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    let schedule: any = null;
    let slotDuration = 30; // Default fallback

    // Determine slot duration (priority: daily override > weekly schedule > default)
    if (dailyOverride && !dailyError) {
      slotDuration = dailyOverride.slot_duration || weeklySchedule?.slot_duration || 30;
    } else if (weeklySchedule) {
      slotDuration = weeklySchedule.slot_duration || 30;
    }

    // Build schedule: daily override takes precedence for time window; weekly provides fallback/breaks
    if (dailyOverride && !dailyError) {
      schedule = {
        start_time: dailyOverride.start_time || weeklySchedule?.start_time,
        end_time: dailyOverride.end_time || weeklySchedule?.end_time,
        break_start_time: dailyOverride.break_start_time ?? weeklySchedule?.break_start_time,
        break_end_time: dailyOverride.break_end_time ?? weeklySchedule?.break_end_time,
        is_available: dailyOverride.is_available,
      };
      console.log(`Using daily override for ${date} with slot_duration: ${slotDuration} minutes`);
    } else if (weeklySchedule) {
      schedule = weeklySchedule;
      console.log(`Using weekly schedule for day ${dayOfWeek} with slot_duration: ${slotDuration} minutes`);
    }

    // If no schedule or not available, return empty slots
    if (!schedule || schedule.is_available === false) {
      return new Response(
        JSON.stringify({ available_slots: [] }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }
    const startMinutes = parseTimeToMinutes(schedule.start_time);
    const endMinutes = parseTimeToMinutes(schedule.end_time);
    const breakStart = schedule.break_start_time
      ? parseTimeToMinutes(schedule.break_start_time)
      : null;
    const breakEnd = schedule.break_end_time
      ? parseTimeToMinutes(schedule.break_end_time)
      : null;

    // Generate all potential slots
    const allSlots24h: string[] = [];
    for (
      let t = startMinutes;
      t + slotDuration <= endMinutes;
      t += slotDuration
    ) {
      // Skip break window
      if (
        breakStart !== null &&
        breakEnd !== null &&
        t >= breakStart &&
        t < breakEnd
      ) {
        continue;
      }
      allSlots24h.push(minutesTo24h(t));
    }

    // Fetch booked appointments for that date/doctor/org
    let bookedRows: any[] = [];
    let bookedErr: any = null;
    
    try {
      const result = await supabase
        .from("appointments")
        .select("appointment_time")
        .eq("organization_id", organization_id)
        .eq("doctor_id", doctor_id)
        .eq("appointment_date", date)
        .in("status", ["scheduled", "pending", "booked"]);
      
      bookedRows = result.data || [];
      bookedErr = result.error;
    } catch (err) {
      console.error("Exception fetching booked appointments:", err);
      bookedErr = err;
    }

    if (bookedErr) {
      console.error("Error fetching booked appointments:", JSON.stringify(bookedErr, null, 2));
      console.error("Query params:", { organization_id, doctor_id, date });
      
      // If it's a permission/RLS error, try without status filter
      console.warn("Trying to fetch appointments without status filter...");
      const retryResult = await supabase
        .from("appointments")
        .select("appointment_time")
        .eq("organization_id", organization_id)
        .eq("doctor_id", doctor_id)
        .eq("appointment_date", date);
      
      if (retryResult.error) {
        console.error("Retry also failed:", JSON.stringify(retryResult.error, null, 2));
        // If still fails, assume no bookings and continue
        bookedRows = [];
      } else {
        bookedRows = retryResult.data || [];
      }
    }

    const bookedSet = new Set(
      (bookedRows || []).map((r: any) =>
        (r.appointment_time as string).slice(0, 5)
      )
    );

    // Filter out booked slots and convert to 12h for UI
    const availableSlots = allSlots24h
      .filter((t) => !bookedSet.has(t))
      .map((t) => to12h(t));

    return new Response(
      JSON.stringify({
        available_slots: availableSlots,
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

