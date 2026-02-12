# Fix "Failed to create patient" Error

## Problem
Getting `500 Internal Server Error` with message "Failed to create patient" when trying to book an appointment.

## Root Cause
The `patients` table has a database constraint that requires **either** `date_of_birth` **OR** `age` to be provided. The current code sets `age: null`, which violates this constraint.

## Solution

I've updated the `create-appointment` Edge Function to:
1. Set a default `age: 30` when creating new patients
2. Add better error logging to see the actual database error
3. Improve error messages

## What You Need to Do

### Step 1: Redeploy the Updated Function

```bash
supabase functions deploy create-appointment --no-verify-jwt
```

Or update it via Supabase Dashboard:
1. Go to Edge Functions
2. Open `create-appointment`
3. Replace the code with the updated version
4. Deploy

### Step 2: Check Supabase Logs

After redeploying, if you still get errors, check the Edge Function logs:
1. Go to Supabase Dashboard → Edge Functions → Logs
2. Look for the `create-appointment` function logs
3. Check the error message - it will show the actual database error

### Step 3: Verify Database Schema

Run this query to check the patients table constraints:

```sql
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'patients'
ORDER BY ordinal_position;
```

Check if there's a constraint requiring `date_of_birth` or `age`.

## Alternative Solutions

### Option 1: Make age/date_of_birth optional in database

If you want to allow patients without age/DOB, you can modify the database constraint:

```sql
-- Check current constraints
SELECT 
  conname as constraint_name,
  pg_get_constraintdef(oid) as constraint_definition
FROM pg_constraint
WHERE conrelid = 'patients'::regclass;

-- If there's a check constraint, you may need to modify it
-- Or make the columns nullable if they're not already
```

### Option 2: Collect age/DOB in booking form

You could add an optional age or date of birth field to the booking form, but this requires frontend changes.

### Option 3: Use a default date_of_birth instead

Instead of `age: 30`, you could set a default `date_of_birth`:

```typescript
date_of_birth: new Date(new Date().setFullYear(new Date().getFullYear() - 30)).toISOString().split('T')[0]
```

## Current Fix

The updated function now sets `age: 30` as a default. This satisfies the database constraint. Clinic staff can update the age later when they have the correct information.

## Testing

After redeploying, test the booking flow again:

1. Fill out the booking form
2. Submit
3. Check if appointment is created successfully
4. Verify patient was created in database:

```sql
SELECT id, first_name, last_name, phone, age, email
FROM patients
ORDER BY created_at DESC
LIMIT 1;
```

## If Still Failing

Check the Edge Function logs for the exact error message. Common issues:

1. **Missing organization_id**: Verify organization exists
2. **Phone format**: Must include country code (e.g., `+91`)
3. **Unique constraint violation**: Patient with same phone already exists
4. **Missing required fields**: Check all required columns are provided

## Next Steps

1. ✅ Redeploy `create-appointment` function
2. ✅ Test booking flow
3. ✅ Check logs if errors persist
4. ✅ Update age/DOB later if needed

