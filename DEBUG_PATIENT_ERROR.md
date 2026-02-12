# Debug "Failed to create patient" Error

## Current Status
You're still getting the "Failed to create patient" error. I've updated the code to show more detailed error messages.

## Steps to Debug

### Step 1: Check Supabase Edge Function Logs

The most important step - check the actual error in Supabase:

1. Go to your Supabase Dashboard
2. Navigate to **Edge Functions** → **Logs**
3. Find the `create-appointment` function
4. Look for the most recent error logs
5. The logs will show:
   - The exact database error
   - The patient data that was attempted
   - Any constraint violations

### Step 2: Redeploy the Updated Function

I've updated the function to:
- Show detailed error messages
- Log the patient data being inserted
- Return error details in the response

**Redeploy:**
```bash
supabase functions deploy create-appointment --no-verify-jwt
```

### Step 3: Test Again and Check Browser Console

After redeploying:
1. Try booking again
2. Check the browser console - you should now see more detailed error messages
3. The error message should include the actual database error

### Step 4: Common Database Errors

Based on the error details, here are common issues:

#### Error: "null value in column violates not-null constraint"

**Solution:** Check which column is missing:
- `first_name` - required
- `last_name` - required  
- `phone` - required
- `organization_id` - required
- Either `age` OR `date_of_birth` - required

#### Error: "duplicate key value violates unique constraint"

**Solution:** Patient with same phone already exists. The function should handle this, but check if the lookup is working.

#### Error: "foreign key constraint violation"

**Solution:** 
- `organization_id` doesn't exist - verify organization exists
- Check if there are other foreign key constraints

#### Error: "check constraint violation"

**Solution:** There might be a check constraint on the `patients` table that we're not satisfying.

### Step 5: Verify Database Schema

Run this query to see the exact table structure:

```sql
-- Check patients table structure
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'patients'
ORDER BY ordinal_position;

-- Check constraints
SELECT 
  conname as constraint_name,
  pg_get_constraintdef(oid) as constraint_definition
FROM pg_constraint
WHERE conrelid = 'patients'::regclass;
```

### Step 6: Test Patient Creation Directly

Try creating a patient directly in the database to see what's required:

```sql
-- Test patient creation
INSERT INTO patients (
  organization_id,
  first_name,
  last_name,
  phone,
  email,
  age
)
VALUES (
  (SELECT id FROM organizations WHERE slug = 'varna-skin'),
  'Test',
  'User',
  '+919876543210',
  'test@example.com',
  30
)
RETURNING *;
```

If this works, the issue is in the Edge Function. If it fails, you'll see the exact error.

### Step 7: Check Required Fields

Based on your schema, these fields are required:
- ✅ `organization_id` - We get this from organizations table
- ✅ `first_name` - We split from name
- ✅ `last_name` - We split from name (can be empty string)
- ✅ `phone` - From form
- ⚠️ `age` OR `date_of_birth` - We set age: 30
- Optional: `email` - From form (can be null)

### Step 8: Verify Organization Exists

```sql
SELECT id, name, slug 
FROM organizations 
WHERE slug = 'varna-skin';
```

If this returns nothing, create it:
```sql
INSERT INTO organizations (id, name, slug, subscription_status)
VALUES (
  gen_random_uuid(),
  'Varna Skin',
  'varna-skin',
  'active'
)
RETURNING id;
```

## What to Share

After checking the logs, share:
1. The exact error message from Supabase logs
2. The patient data that was attempted (from logs)
3. Any constraint violations shown

This will help identify the exact issue.

## Quick Fix Checklist

- [ ] Check Supabase Edge Function logs
- [ ] Redeploy updated function
- [ ] Test booking again
- [ ] Check browser console for detailed error
- [ ] Verify organization exists
- [ ] Verify patient table structure
- [ ] Test direct SQL insert

## Next Steps

1. **Most Important:** Check the Supabase logs - they will show the exact error
2. Redeploy the function with better error handling
3. Test and share the detailed error message
4. We can then fix the specific issue

