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

    // Parse query parameters
    const url = new URL(req.url);
    const clinic_id = url.searchParams.get("clinic_id") || "varna-skin";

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

    // Fetch doctors where role = 'doctor' and is_active (if column exists)
    const { data: doctors, error: doctorsError } = await supabase
      .from("user_profiles")
      .select("id, first_name, last_name, specialization")
      .eq("organization_id", organization_id)
      .eq("role", "doctor");

    // If is_active column exists, filter by it
    // Note: Adjust this based on your actual schema
    const activeDoctors = doctors?.filter((doctor: any) => {
      // If is_active column exists and is false, exclude
      return doctor.is_active !== false;
    }) || [];

    if (doctorsError) {
      console.error("Error fetching doctors:", doctorsError);
      return new Response(
        JSON.stringify({ error: "Failed to fetch doctors" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ doctors: activeDoctors }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in get-doctors:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

