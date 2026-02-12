# Information Needed from Clinic Management App Repository

Please provide the following information from your clinic management app codebase. This will help me create the exact integration code that matches your existing system.

---

## 1. Database Schema & Table Structure

### Questions:
1. **What is the exact table name for patients?**
   - Is it `patients`, `patient`, `users`, or something else?
   - What are the exact column names? (especially for: id, name, email, phone)

2. **What is the exact table name for appointments?**
   - Is it `appointments`, `appointment`, `bookings`, or something else?
   - What are the exact column names? (especially for: id, patient_id, organization_id, doctor_id, treatment, date, time, status, source, metadata)

3. **What is the exact table name for organizations/clinics?**
   - Is it `organizations`, `organization`, `clinics`, `clinic`, or something else?
   - What is the column name for the clinic slug? (e.g., `clinic_slug`, `slug`, `identifier`)
   - What is the column name for organization ID? (e.g., `id`, `organization_id`, `org_id`)

4. **What is the exact table name for doctors?**
   - Is it `doctors`, `doctor`, `physicians`, or something else?
   - What are the column names? (especially for: id, organization_id, name, is_active)

5. **Do you have an availability table?**
   - If yes, what is the table name?
   - What are the column names? (especially for: organization_id, date, slots)

6. **What is the data type for IDs?**
   - UUID? TEXT? INTEGER?
   - Example: `id UUID PRIMARY KEY` or `id TEXT PRIMARY KEY`

---

## 2. Organization/Clinic Mapping

### Questions:
1. **What is the organization_id for "varna-skin"?**
   - Is it a UUID like `550e8400-e29b-41d4-a716-446655440000`?
   - Or a string like `org_vsk_001`?
   - Or something else?

2. **How is the clinic_id (slug) mapped to organization_id?**
   - Is there a mapping table?
   - Or is it stored directly in a column?
   - Show me the query or code that does this mapping

3. **Are there other clinics in the system?**
   - If yes, list them with their slugs and organization_ids

---

## 3. Supabase Edge Functions Setup

### Questions:
1. **What is your Supabase project URL?**
   - Format: `https://[project-id].supabase.co`
   - This is needed for the API base URL

2. **What authentication method do you use for Edge Functions?**
   - Bearer token with anon key?
   - Bearer token with service role key?
   - Custom API key?
   - Show me an example of how you authenticate in existing Edge Functions

3. **What is the structure of your existing Edge Functions?**
   - Show me the folder structure (e.g., `supabase/functions/`)
   - Do you have a `_shared` folder for utilities?
   - Show me an example of an existing Edge Function to match the code style

4. **What imports/packages do you use?**
   - Show me the imports from an existing Edge Function
   - Example: `import { serve } from "https://deno.land/std@0.177.0/http/server.ts"`

---

## 4. Doctor Assignment Logic

### Questions:
1. **How do you currently assign doctors to appointments?**
   - Show me the existing code/logic for doctor assignment
   - Is there a function that does this?
   - What is the assignment algorithm? (least appointments, round-robin, treatment-based, etc.)

2. **What happens if no doctor is available?**
   - Set doctor_id to NULL?
   - Assign a default doctor?
   - Throw an error?

3. **Do you have a view or function for doctor workload?**
   - If yes, show me the SQL or code

---

## 5. Availability & Time Slots

### Questions:
1. **How do you currently determine available time slots?**
   - Show me the existing code/logic
   - Is there an existing function like `get-available-slots`?
   - What does it return? (format, structure)

2. **What are the default time slots?**
   - List them exactly as they appear in your system
   - Format: `["9:00 AM", "10:00 AM", ...]` or `["09:00", "10:00", ...]`?

3. **How do you store custom availability per day?**
   - Is there an availability table?
   - Or is it calculated on the fly?
   - Show me the structure

4. **What appointment statuses block a time slot?**
   - Example: `["pending", "confirmed"]` block slots
   - `["cancelled", "completed"]` don't block slots
   - Confirm which statuses should block availability

---

## 6. Patient Management

### Questions:
1. **How do you currently look up existing patients?**
   - Show me the existing code/logic
   - Do you match by phone, email, or both?
   - What is the exact query?

2. **How do you create new patients?**
   - Show me the existing code/logic
   - What fields are required?
   - What fields are optional?

3. **Are there any validation rules for patient data?**
   - Phone format requirements?
   - Email format requirements?
   - Name requirements?

---

## 7. Appointment Creation

### Questions:
1. **How do you currently create appointments?**
   - Show me the existing code/logic
   - What is the exact insert query/structure?
   - What fields are required vs optional?

2. **What is the default status for new appointments?**
   - Is it `"pending"`, `"confirmed"`, or something else?

3. **How do you store metadata?**
   - Is it a JSONB column?
   - What structure do you use?
   - Show me an example

4. **Do you generate appointment IDs or use database UUIDs?**
   - If you generate them, what format? (e.g., `APT123456`)
   - If database UUIDs, confirm the column type

---

## 8. Error Handling & Response Format

### Questions:
1. **What is your standard API response format?**
   - Show me an example of a successful response
   - Show me an example of an error response
   - Do you use `{success: true/false, message: "...", data: {...}}` format?

2. **What HTTP status codes do you use?**
   - 200 for success?
   - 201 for created?
   - 400 for bad request?
   - 500 for server error?

3. **How do you handle validation errors?**
   - Show me an example

---

## 9. Existing Edge Functions Reference

### Questions:
1. **Do you have existing Edge Functions I can reference?**
   - Show me `get-available-slots` function (if it exists)
   - Show me `create-guest-booking` function (if it exists)
   - Show me `confirm-booking` function (if it exists)
   - This helps me match your code style and patterns

2. **What shared utilities do you have?**
   - Show me any shared helper functions
   - Database connection helpers
   - Response formatting helpers
   - Error handling helpers

---

## 10. Environment & Configuration

### Questions:
1. **What environment variables do you use?**
   - Show me your `.env` or environment config
   - What are the variable names? (e.g., `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)

2. **Do you have any configuration files?**
   - Show me any config files that define clinic settings
   - Default values
   - Constants

---

## Quick Checklist - What to Provide:

- [ ] Database table names and column names (exact)
- [ ] Organization ID for varna-skin
- [ ] Supabase project URL
- [ ] Authentication method and example
- [ ] Existing Edge Function example (code)
- [ ] Doctor assignment logic (code or description)
- [ ] Availability/slot logic (code or description)
- [ ] Patient lookup/creation logic (code)
- [ ] Appointment creation logic (code)
- [ ] API response format examples
- [ ] Default time slots list
- [ ] Environment variable names

---

## How to Provide This Information:

You can either:

1. **Share code snippets** from your clinic management repo
2. **Answer each question** directly
3. **Point me to specific files** in your repo (if I have access)
4. **Share a database schema dump** or ER diagram
5. **Share example API responses** from existing endpoints

---

**Once you provide this information, I can create:**
- Exact Supabase Edge Functions matching your code style
- Frontend integration code
- Database queries matching your schema
- Error handling matching your patterns

