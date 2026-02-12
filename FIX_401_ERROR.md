# Fix 401 Unauthorized Error

## Problem
Getting `401 Unauthorized` errors when calling Supabase Edge Functions.

## Solution Options

### Option 1: Deploy Functions Without JWT Verification (Recommended)

Supabase Edge Functions can be deployed with or without JWT verification. For public booking endpoints, it's better to disable JWT verification.

**Redeploy your functions with the `--no-verify-jwt` flag:**

```bash
supabase functions deploy create-appointment --no-verify-jwt
supabase functions deploy check-availability --no-verify-jwt
supabase functions deploy get-available-slots --no-verify-jwt
```

**Or via Supabase Dashboard:**
1. Go to Edge Functions
2. Edit each function
3. In the settings, disable "Verify JWT" or set it to "No verification"
4. Redeploy

### Option 2: Verify API Key is Correct

1. **Check your `.env` file:**
   ```env
   VITE_CLINIC_API_KEY=your_actual_key_here
   ```

2. **Get your API key from Supabase:**
   - Go to your Supabase project dashboard
   - Navigate to Settings → API
   - Copy the **"anon" key** (for public access)
   - Or use **"service_role" key** (for full access - use carefully)

3. **Restart your dev server** after updating `.env`:
   ```bash
   npm run dev
   ```

### Option 3: Check Function Authentication Settings

If you deployed via Supabase Dashboard, check:

1. Go to Edge Functions in your Supabase dashboard
2. Click on each function
3. Check the "Authentication" settings
4. Make sure it's set to allow public access or uses the correct authentication method

### Option 4: Test with curl

Test if the function works with curl:

```bash
# Replace YOUR_API_KEY with your actual anon key
curl -X GET "https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1/get-available-slots?doctor_id=test&date=2025-12-31&clinic_id=varna-skin" \
  -H "apikey: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

If this works, the issue is in the frontend. If it doesn't, the issue is with the function deployment.

## Quick Fix Steps

1. **Verify `.env` file exists and has correct key:**
   ```bash
   cat .env
   # Should show:
   # VITE_CLINIC_API_KEY=your_key_here
   ```

2. **Redeploy functions without JWT verification:**
   ```bash
   supabase functions deploy create-appointment --no-verify-jwt
   supabase functions deploy check-availability --no-verify-jwt
   supabase functions deploy get-available-slots --no-verify-jwt
   ```

3. **Restart dev server:**
   ```bash
   npm run dev
   ```

4. **Test again in browser**

## Why This Happens

Supabase Edge Functions by default require JWT authentication. When you call them from a frontend:
- They expect a valid JWT token in the `Authorization` header
- Or they need to be deployed with `--no-verify-jwt` to allow public access with just the API key

For public booking endpoints, it's better to disable JWT verification and use the API key only.

## Updated Code

I've updated `src/services/clinicApi.ts` to include both `apikey` and `Authorization: Bearer` headers, which should work with either authentication method.

## Still Having Issues?

1. **Check browser console** - Look for the exact error message
2. **Check Network tab** - See what headers are being sent
3. **Check Supabase logs** - Go to Edge Functions → Logs to see server-side errors
4. **Verify API key** - Make sure it's the correct key from Supabase dashboard

