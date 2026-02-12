# Appointment Booking Integration - Quick Checklist

## Pre-Implementation Setup

### Database Setup
- [ ] Create `patients` table with required fields
- [ ] Create `appointments` table with required fields
- [ ] Create `organizations` table for clinic mapping
- [ ] Create `doctors` table (if not exists)
- [ ] Create `availability` table (optional, for custom slots)
- [ ] Set up database indexes for performance
- [ ] Insert organization record: `varna-skin` → `org_vsk_001`
- [ ] Test database connections

### Supabase Edge Functions Setup
- [ ] Create `create-appointment` function
- [ ] Create `check-availability` function
- [ ] Create `get-available-slots` function
- [ ] Set up shared utilities (`_shared/utils.ts`)
- [ ] Configure environment variables (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
- [ ] Test functions locally with Deno
- [ ] Deploy functions to Supabase
- [ ] Test deployed functions with Postman/curl

### Frontend Setup
- [ ] Create `.env` file with API credentials
- [ ] Create `src/services/clinicApi.ts` service file
- [ ] Add TypeScript types for API responses
- [ ] Update `BookAppointment.tsx` component
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test booking flow

## Implementation Steps

### Step 1: Backend API Functions
- [ ] Implement patient lookup/creation logic
- [ ] Implement clinic_id → organization_id mapping
- [ ] Implement appointment creation with UUID
- [ ] Implement doctor auto-assignment logic
- [ ] Implement metadata storage (timestamp, user_agent, IP)
- [ ] Implement availability checking logic
- [ ] Implement slot fetching logic

### Step 2: Frontend Integration
- [ ] Create API service functions
- [ ] Add date change handler to fetch slots
- [ ] Update time slot dropdown to use real-time data
- [ ] Add availability check before submission
- [ ] Update submit handler to call clinic API
- [ ] Keep Google Sheets as backup
- [ ] Add success/error messaging

### Step 3: Testing
- [ ] Test with new patient (auto-create)
- [ ] Test with existing patient (lookup)
- [ ] Test availability checking
- [ ] Test slot fetching
- [ ] Test error scenarios
- [ ] Test on mobile devices
- [ ] Test with network failures
- [ ] Test with invalid data

### Step 4: Deployment
- [ ] Deploy Supabase functions to production
- [ ] Update frontend environment variables
- [ ] Deploy frontend to production
- [ ] Monitor API logs
- [ ] Monitor error rates
- [ ] Set up alerts

## Key Decisions Made

✅ **Patient Auto-Create:** Yes - automatically create if not exists  
✅ **Appointment ID:** Use DB UUID (not custom format)  
✅ **Doctor Assignment:** Auto-assign based on workload  
✅ **Availability Source:** Derive from appointments table  
✅ **Slot List:** Fetch per-clinic/per-day from database  

## API Endpoints Summary

1. **POST /api/appointments**
   - Creates appointment
   - Auto-creates patient if needed
   - Auto-assigns doctor
   - Returns appointment_id (UUID)

2. **POST /api/availability/check**
   - Checks if specific date/time is available
   - Returns boolean + message

3. **GET /api/availability/slots**
   - Gets available slots for a date
   - Filters out booked slots
   - Returns array of time strings

## Environment Variables Needed

### Frontend (.env)
```
VITE_CLINIC_API_BASE=https://[project].supabase.co/functions/v1
VITE_CLINIC_API_KEY=your_api_key
VITE_CLINIC_ID=varna-skin
```

### Backend (Supabase Secrets)
```
SUPABASE_URL=https://[project].supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Testing Commands

### Test Create Appointment
```bash
curl -X POST https://[project].supabase.co/functions/v1/create-appointment \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [API_KEY]" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+919876543210",
    "treatment": "Acne & Acne Scars Treatment",
    "date": "2024-12-25",
    "time": "10:00 AM",
    "clinic_id": "varna-skin"
  }'
```

### Test Check Availability
```bash
curl -X POST https://[project].supabase.co/functions/v1/check-availability \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [API_KEY]" \
  -d '{
    "date": "2024-12-25",
    "time": "10:00 AM",
    "clinic_id": "varna-skin"
  }'
```

### Test Get Available Slots
```bash
curl -X GET "https://[project].supabase.co/functions/v1/get-available-slots?date=2024-12-25&clinic_id=varna-skin" \
  -H "Authorization: Bearer [API_KEY]"
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| CORS errors | Configure CORS headers in Edge Functions |
| 401 Unauthorized | Check API key in Authorization header |
| 400 Bad Request | Verify request body format matches spec |
| Slot not showing | Check availability table or default slots |
| Patient not found | Verify patient lookup query (phone/email) |
| Doctor not assigned | Check doctor assignment logic and doctor table |

## Next Steps After Integration

1. Monitor appointment bookings for first week
2. Collect user feedback
3. Optimize based on usage patterns
4. Add email/SMS notifications
5. Implement appointment reminders
6. Add patient portal features

---

**Quick Reference:** See `INTEGRATION_REQUIREMENTS.md` for detailed specifications.

