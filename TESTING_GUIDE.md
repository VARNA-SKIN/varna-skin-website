# Integration Testing Guide
## Verify Your Booking Integration is Working

---

## Step 1: Verify Edge Functions are Deployed

### Test 1: Check create-appointment function

```bash
curl -X POST https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/create-appointment \
  -H "Content-Type: application/json" \
  -H "apikey: YOUR_API_KEY" \
  -d '{
    "clinic_id": "varna-skin",
    "doctor_id": "test-doctor-id",
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+919876543210",
    "treatment": "Acne & Acne Scars Treatment",
    "date": "2025-12-31",
    "time": "10:00 AM"
  }'
```

**Expected Response:**
- If organization doesn't exist: `{"error": "Invalid clinic_id"}`
- If doctor doesn't exist: Will fail at conflict check or patient creation
- If everything works: `{"success": true, "appointment_id": "uuid", "message": "Appointment booked successfully"}`

### Test 2: Check check-availability function

```bash
curl -X POST https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/check-availability \
  -H "Content-Type: application/json" \
  -H "apikey: YOUR_API_KEY" \
  -d '{
    "clinic_id": "varna-skin",
    "doctor_id": "test-doctor-id",
    "date": "2025-12-31",
    "time": "10:00 AM"
  }'
```

**Expected Response:**
- `{"available": true, "message": "Slot available"}` or
- `{"available": false, "message": "Slot not available"}`

### Test 3: Check get-available-slots function

```bash
curl -X GET "https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/get-available-slots?doctor_id=test-doctor-id&date=2025-12-31&clinic_id=varna-skin" \
  -H "apikey: YOUR_API_KEY"
```

**Expected Response:**
- `{"available_slots": ["9:00 AM", "10:00 AM", ...]}`

---

## Step 2: Verify Organization Exists

Run this query in your Supabase SQL Editor:

```sql
SELECT id, name, slug 
FROM organizations 
WHERE slug = 'varna-skin';
```

**Expected Result:**
- Should return one row with the organization details
- **Save the `id` (UUID)** - you'll need it for testing

If it doesn't exist, create it:

```sql
INSERT INTO organizations (id, name, slug, subscription_status)
VALUES (
  gen_random_uuid(),
  'Varna Skin',
  'varna-skin',
  'active'
)
RETURNING id, name, slug;
```

---

## Step 3: Get Doctor IDs

Run this query to get actual doctor IDs:

```sql
SELECT id, first_name, last_name, specialization 
FROM user_profiles 
WHERE organization_id = (
  SELECT id FROM organizations WHERE slug = 'varna-skin'
)
AND role = 'doctor' 
AND is_active = true;
```

**Expected Result:**
- List of doctors with their UUIDs
- **Copy the UUIDs** - you'll need them for the frontend

---

## Step 4: Update Frontend Doctor IDs

### Option A: Hardcode Doctor IDs (Quick Test)

Edit `src/pages/BookAppointment.tsx` and update the `defaultDoctors` array:

```typescript
const defaultDoctors: Doctor[] = [
  { 
    id: "paste-actual-doctor-uuid-here", 
    first_name: "Anusha", 
    last_name: "Nagral Reddy", 
    specialization: "Dermatologist" 
  },
  { 
    id: "paste-actual-doctor-uuid-here-2", 
    first_name: "Vijayalaxmi", 
    last_name: "", 
    specialization: "Aesthetic Gynecologist" 
  },
];
```

### Option B: Create get-doctors Endpoint (Recommended)

Create `supabase/functions/get-doctors/index.ts`:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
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

    const { data: org, error: orgError } = await supabase
      .from("organizations")
      .select("id")
      .eq("slug", clinic_id)
      .single();

    if (orgError || !org) {
      return new Response(
        JSON.stringify({ error: "Invalid clinic_id" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: doctors, error: doctorsError } = await supabase
      .from("user_profiles")
      .select("id, first_name, last_name, specialization")
      .eq("organization_id", org.id)
      .eq("role", "doctor")
      .eq("is_active", true);

    if (doctorsError) {
      return new Response(
        JSON.stringify({ error: "Failed to fetch doctors" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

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

Then update `src/services/clinicApi.ts` to use the real endpoint (remove the placeholder comment).

---

## Step 5: Test the Booking Flow

### 5.1 Open Your Website

1. Start your dev server: `npm run dev`
2. Navigate to the booking page: `/book-appointment`

### 5.2 Test the Form

1. **Fill in the form:**
   - Name: Test User
   - Email: test@example.com
   - Phone: +919876543210 (must include country code)
   - Select a doctor (should show doctors from your database)
   - Select a treatment
   - Select a date (future date)
   - Select a time (should show available slots)

2. **Submit the form**

3. **Check the results:**
   - Should see success message with appointment ID
   - Check browser console for any errors
   - Check network tab to see API calls

### 5.3 Verify in Database

```sql
-- Check new appointment
SELECT 
  a.id as appointment_id,
  a.appointment_date,
  a.appointment_time,
  a.status,
  a.source,
  p.first_name || ' ' || p.last_name as patient_name,
  p.phone,
  p.email
FROM appointments a
JOIN patients p ON a.patient_id = p.id
WHERE a.source = 'website'
ORDER BY a.created_at DESC
LIMIT 5;
```

**Expected Result:**
- Should see your test appointment
- Status should be `'scheduled'`
- Source should be `'website'`
- Patient should be created/linked

### 5.4 Check Google Sheets Backup

- Open your Google Sheets
- Should see a new row with the appointment details
- Should include the appointment_id

---

## Step 6: Common Issues & Solutions

### Issue: "Invalid clinic_id" error

**Solution:**
```sql
-- Verify organization exists
SELECT * FROM organizations WHERE slug = 'varna-skin';
```

### Issue: Doctor selection is empty

**Solution:**
- Update `defaultDoctors` array with real UUIDs
- Or create `get-doctors` endpoint

### Issue: "Time slot not available" for all slots

**Solution:**
- Check if `get_available_time_slots` RPC function exists
- Check if doctor has schedule configured
- Check if date is in the future

### Issue: CORS errors in browser

**Solution:**
- Verify API key is correct in `.env`
- Check Edge Functions have CORS headers
- Verify `apikey` header is being sent

### Issue: "Failed to create patient"

**Solution:**
- Check phone format (must include country code: `+91`)
- Check if patient already exists with same phone
- Verify `patients` table structure

### Issue: No slots showing

**Solution:**
- Check if date is valid (future date)
- Check if doctor_id is valid
- Check browser console for errors
- Verify `get_available_time_slots` RPC function works

---

## Step 7: Production Checklist

Before going live:

- [ ] All Edge Functions deployed
- [ ] Environment variables set in production
- [ ] Doctor IDs updated (or get-doctors endpoint created)
- [ ] Organization exists in database
- [ ] Test booking flow works end-to-end
- [ ] Google Sheets backup working
- [ ] Error handling tested
- [ ] Mobile responsiveness checked
- [ ] Browser console has no errors

---

## Quick Test Script

Save this as `test-integration.sh`:

```bash
#!/bin/bash

API_KEY="your_api_key_here"
BASE_URL="https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1"
DOCTOR_ID="your_doctor_id_here"

echo "Testing check-availability..."
curl -X POST "$BASE_URL/check-availability" \
  -H "Content-Type: application/json" \
  -H "apikey: $API_KEY" \
  -d "{\"clinic_id\": \"varna-skin\", \"doctor_id\": \"$DOCTOR_ID\", \"date\": \"2025-12-31\", \"time\": \"10:00 AM\"}"

echo -e "\n\nTesting get-available-slots..."
curl -X GET "$BASE_URL/get-available-slots?doctor_id=$DOCTOR_ID&date=2025-12-31&clinic_id=varna-skin" \
  -H "apikey: $API_KEY"

echo -e "\n\nDone!"
```

---

## Next Steps After Testing

1. ✅ Fix any issues found
2. ✅ Update doctor IDs in production
3. ✅ Test with real data
4. ✅ Monitor error logs
5. ✅ Set up notifications (optional)
6. ✅ Deploy to production

---

**Good luck with testing!** 🚀

If you encounter any issues, check:
- Browser console for frontend errors
- Supabase Edge Functions logs
- Database queries
- Network tab in browser dev tools

