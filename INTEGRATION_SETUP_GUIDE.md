# Integration Setup Guide
## Website to Clinic Management App Integration

This guide will help you set up the integration between the website and your clinic management app.

---

## Prerequisites

1. ✅ Supabase project with Edge Functions enabled
2. ✅ Database tables created (patients, appointments, organizations, user_profiles)
3. ✅ RPC functions created (`get_available_time_slots`, `check_time_slot_conflict`)
4. ✅ Organization record with slug `varna-skin` exists

---

## Step 1: Deploy Supabase Edge Functions

### 1.1 Create Functions Directory Structure

If you don't have a `supabase` folder, create it:

```bash
mkdir -p supabase/functions/create-appointment
mkdir -p supabase/functions/check-availability
mkdir -p supabase/functions/get-available-slots
```

### 1.2 Deploy Functions

Using Supabase CLI:

```bash
# Install Supabase CLI if not installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref ufitxcjsfgopnebpcghr

# Deploy functions
supabase functions deploy create-appointment
supabase functions deploy check-availability
supabase functions deploy get-available-slots
```

Or deploy via Supabase Dashboard:
1. Go to your Supabase project dashboard
2. Navigate to Edge Functions
3. Create new functions and paste the code from:
   - `supabase/functions/create-appointment/index.ts`
   - `supabase/functions/check-availability/index.ts`
   - `supabase/functions/get-available-slots/index.ts`

### 1.3 Verify Functions

Test each function using curl or Postman:

```bash
# Test create-appointment (will fail without valid data, but should return error, not 404)
curl -X POST https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/create-appointment \
  -H "Content-Type: application/json" \
  -H "apikey: YOUR_API_KEY" \
  -d '{}'

# Test check-availability
curl -X POST https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/check-availability \
  -H "Content-Type: application/json" \
  -H "apikey: YOUR_API_KEY" \
  -d '{"clinic_id": "varna-skin", "doctor_id": "test", "date": "2025-01-20", "time": "10:00 AM"}'

# Test get-available-slots
curl -X GET "https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/get-available-slots?doctor_id=test&date=2025-01-20&clinic_id=varna-skin" \
  -H "apikey: YOUR_API_KEY"
```

---

## Step 2: Configure Frontend Environment

### 2.1 Create .env File

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 2.2 Fill in Environment Variables

Edit `.env` and add your Supabase API key:

```env
VITE_CLINIC_API_BASE=https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1
VITE_CLINIC_API_KEY=your_actual_supabase_anon_key
VITE_CLINIC_ID=varna-skin
```

**Where to get API key:**
1. Go to your Supabase project dashboard
2. Navigate to Settings → API
3. Copy the "anon" or "service_role" key
4. Use "anon" key for public access, or "service_role" for full access

### 2.3 Restart Development Server

After updating `.env`, restart your dev server:

```bash
npm run dev
# or
yarn dev
```

---

## Step 3: Update Doctor IDs

### 3.1 Get Doctor IDs from Database

Query your database to get actual doctor IDs:

```sql
SELECT id, first_name, last_name, specialization 
FROM user_profiles 
WHERE organization_id = (
  SELECT id FROM organizations WHERE slug = 'varna-skin'
)
AND role = 'doctor' 
AND is_active = true;
```

### 3.2 Update BookAppointment Component

Edit `src/pages/BookAppointment.tsx` and replace the `defaultDoctors` array with actual doctor IDs:

```typescript
const defaultDoctors: Doctor[] = [
  { 
    id: "actual-doctor-uuid-1", 
    first_name: "Anusha", 
    last_name: "Nagral Reddy", 
    specialization: "Dermatologist" 
  },
  { 
    id: "actual-doctor-uuid-2", 
    first_name: "Vijayalaxmi", 
    last_name: "", 
    specialization: "Aesthetic Gynecologist" 
  },
];
```

**OR** Create a `get-doctors` Edge Function to fetch doctors dynamically (recommended).

---

## Step 4: Create Get-Doctors Endpoint (Optional but Recommended)

Create `supabase/functions/get-doctors/index.ts`:

```typescript
import { serve } from "htt ps://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const url = new URL(req.url);
    const clinic_id = url.searchParams.get("clinic_id") || "varna-skin";

    const { data: org } = await supabase
      .from("organizations")
      .select("id")
      .eq("slug", clinic_id)
      .single();

    if (!org) {
      return new Response(
        JSON.stringify({ error: "Invalid clinic_id" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: doctors } = await supabase
      .from("user_profiles")
      .select("id, first_name, last_name, specialization")
      .eq("organization_id", org.id)
      .eq("role", "doctor")
      .eq("is_active", true);

    return new Response(
      JSON.stringify({ doctors: doctors || [] }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
```

Deploy it:
```bash
supabase functions deploy get-doctors
```

Then update `src/services/clinicApi.ts` to use the real endpoint instead of placeholder.

---

## Step 5: Verify Organization Slug

### 5.1 Check Organization Exists

Run this query in your Supabase SQL editor:

```sql
SELECT id, name, slug 
FROM organizations 
WHERE slug = 'varna-skin';
```

If it doesn't exist, create it:

```sql
INSERT INTO organizations (id, name, slug, subscription_status)
VALUES (
  gen_random_uuid(),
  'Varna Skin Kurnool',
  'varna-skin',
  'active'
)
RETURNING id;
```

Save the `id` - you'll need it for testing.

---

## Step 6: Test the Integration

### 6.1 Test Flow

1. **Open the booking page** in your browser
2. **Fill in the form:**
   - Name: Test User
   - Email: test@example.com
   - Phone: +919876543210 (with country code)
   - Select a doctor
   - Select a treatment
   - Select a date
   - Select a time (should show available slots)

3. **Submit the form**

4. **Check results:**
   - Should see success message with appointment ID
   - Check Supabase database for new appointment
   - Check Google Sheets for backup entry

### 6.2 Verify in Database

```sql
-- Check new appointment
SELECT * FROM appointments 
WHERE source = 'website' 
ORDER BY created_at DESC 
LIMIT 1;

-- Check patient was created/linked
SELECT p.* FROM patients p
JOIN appointments a ON a.patient_id = p.id
WHERE a.source = 'website'
ORDER BY a.created_at DESC
LIMIT 1;
```

---

## Step 7: Troubleshooting

### Issue: "Invalid clinic_id" error

**Solution:** 
- Verify organization exists: `SELECT * FROM organizations WHERE slug = 'varna-skin';`
- Check the slug matches exactly (case-sensitive)

### Issue: "Time slot not available" even when it should be

**Solution:**
- Check `check_time_slot_conflict` RPC function exists
- Verify appointment statuses: `SELECT DISTINCT status FROM appointments;`
- Check if there are existing appointments blocking the slot

### Issue: "Failed to get available slots"

**Solution:**
- Verify `get_available_time_slots` RPC function exists
- Check doctor_id is valid
- Check date format is YYYY-MM-DD

### Issue: CORS errors

**Solution:**
- Verify CORS headers are set in Edge Functions
- Check if API key is correct
- Ensure `apikey` header is sent in requests

### Issue: Doctor selection not showing

**Solution:**
- Update `defaultDoctors` array with real doctor IDs
- Or create `get-doctors` endpoint and deploy it

---

## Step 8: Production Deployment

### 8.1 Update Environment Variables

For production (Vercel, Netlify, etc.):

1. Go to your hosting platform's environment variables settings
2. Add:
   - `VITE_CLINIC_API_BASE`
   - `VITE_CLINIC_API_KEY`
   - `VITE_CLINIC_ID`

### 8.2 Deploy Functions

Ensure all Edge Functions are deployed to production:

```bash
supabase functions deploy create-appointment --no-verify-jwt
supabase functions deploy check-availability --no-verify-jwt
supabase functions deploy get-available-slots --no-verify-jwt
```

### 8.3 Test Production

Test the booking flow in production environment before going live.

---

## Next Steps

1. ✅ Set up email notifications for appointment confirmations
2. ✅ Set up SMS notifications (using your existing `send-notification` function)
3. ✅ Add appointment reminder system
4. ✅ Create patient portal for appointment management
5. ✅ Add analytics to track booking sources

---

## Support

If you encounter issues:
1. Check browser console for errors
2. Check Supabase Edge Functions logs
3. Verify all environment variables are set
4. Verify database tables and RPC functions exist

---

**Last Updated:** January 2025

