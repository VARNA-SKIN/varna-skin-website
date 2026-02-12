# Appointment Booking Integration Requirements
## Website to Clinic Management App Integration

**Project:** Varna Skin, Laser & Hair Transplant Centre  
**Date:** 2024  
**Version:** 1.0

---

## 1. Overview

### 1.1 Purpose
Enable users to book appointments directly from the website (radiance-beauty-website) and have those appointments automatically synchronized with the custom clinic management app built on Supabase.

### 1.2 Current State
- **Website:** React/Vite application with appointment booking form
- **Clinic App:** Custom clinic management app using Supabase Edge Functions
- **Current Flow:** Website submits to Google Sheets only
- **Target Flow:** Website → Clinic Management App → Google Sheets (backup)

### 1.3 Integration Goals
1. Real-time appointment creation in clinic management system
2. Automatic patient record creation/lookup
3. Real-time availability checking
4. Dynamic time slot loading based on availability
5. Automatic doctor assignment
6. Appointment confirmation and tracking

---

## 2. Technical Architecture

### 2.1 System Components

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│   Website       │─────────▶│  Supabase Edge   │─────────▶│  Clinic App DB  │
│  (React/Vite)   │  HTTPS   │    Functions     │          │   (Supabase)    │
└─────────────────┘         └──────────────────┘         └─────────────────┘
                                      │
                                      ▼
                              ┌──────────────────┐
                              │  Google Sheets   │
                              │    (Backup)      │
                              └──────────────────┘
```

### 2.2 Technology Stack
- **Frontend:** React, TypeScript, Vite
- **Backend:** Supabase Edge Functions (Deno)
- **Database:** Supabase PostgreSQL
- **Authentication:** API Key / Bearer Token
- **Communication:** REST API (HTTPS)

---

## 3. API Endpoints Required

### 3.1 Endpoint 1: Create Appointment
**Purpose:** Create a new appointment in the clinic management system

**Endpoint:** `POST /api/appointments`  
**Base URL:** `https://[your-project].supabase.co/functions/v1/create-appointment`

#### Request Headers
```
Content-Type: application/json
Authorization: Bearer [API_KEY]
X-Clinic-ID: varna-skin (optional, defaults to varna-skin)
```

#### Request Body
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+919876543210",
  "treatment": "Acne & Acne Scars Treatment",
  "date": "2024-12-25",
  "time": "10:00 AM",
  "clinic_id": "varna-skin"
}
```

#### Response (Success - 201)
```json
{
  "success": true,
  "appointment_id": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Appointment created successfully"
}
```

#### Response (Error - 400/500)
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

#### Business Logic Requirements
1. **Patient Management:**
   - Auto-create patient if not exists (match by phone or email)
   - If patient exists, use existing patient record
   - Store: name, email, phone

2. **Appointment Creation:**
   - Generate UUID for appointment_id (use DB UUID, not custom format)
   - Map `clinic_id` (slug) to `organization_id` in database
   - Set status: "pending"
   - Set source: "website"
   - Auto-assign doctor_id based on workload/availability

3. **Metadata Storage:**
   - Store booking_timestamp (ISO format)
   - Store user_agent from request headers
   - Store IP address (x-real-ip or x-forwarded-for header)

---

### 3.2 Endpoint 2: Check Availability
**Purpose:** Check if a specific date/time slot is available

**Endpoint:** `POST /api/availability/check`  
**Base URL:** `https://[your-project].supabase.co/functions/v1/check-availability`

#### Request Headers
```
Content-Type: application/json
Authorization: Bearer [API_KEY]
```

#### Request Body
```json
{
  "date": "2024-12-25",
  "time": "10:00 AM",
  "clinic_id": "varna-skin"
}
```

#### Response (Success - 200)
```json
{
  "available": true,
  "message": "Slot available"
}
```
or
```json
{
  "available": false,
  "message": "Slot not available"
}
```

#### Business Logic Requirements
1. Query appointments table for:
   - Same organization_id (from clinic_id)
   - Same date
   - Same time
   - Status in ["pending", "confirmed"]
2. If no conflicts found → available = true
3. If conflicts found → available = false

---

### 3.3 Endpoint 3: Get Available Slots
**Purpose:** Get list of available time slots for a specific date

**Endpoint:** `GET /api/availability/slots`  
**Base URL:** `https://[your-project].supabase.co/functions/v1/get-available-slots`

#### Request Headers
```
Authorization: Bearer [API_KEY]
```

#### Query Parameters
```
?date=2024-12-25&clinic_id=varna-skin
```

#### Response (Success - 200)
```json
{
  "available_slots": [
    "9:00 AM",
    "10:00 AM",
    "2:00 PM",
    "3:00 PM",
    "5:00 PM"
  ]
}
```

#### Business Logic Requirements
1. **Get Configured Slots:**
   - Query `availability` table for organization_id + date
   - If found, use slots from database
   - If not found, use default slots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

2. **Filter Booked Slots:**
   - Query appointments table for booked slots on that date
   - Filter out booked slots from configured slots
   - Return remaining available slots

---

## 4. Database Schema Requirements

### 4.1 Required Tables

#### 4.1.1 Patients Table
```sql
CREATE TABLE patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(email),
  UNIQUE(phone)
);
```

#### 4.1.2 Appointments Table
```sql
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  organization_id VARCHAR(100) NOT NULL,
  doctor_id UUID REFERENCES doctors(id), -- nullable, auto-assigned
  treatment VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  time VARCHAR(20) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  source VARCHAR(50) DEFAULT 'website',
  metadata JSONB, -- stores booking_timestamp, user_agent, ip_address
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_appointments_org_date ON appointments(organization_id, date);
CREATE INDEX idx_appointments_date_time ON appointments(date, time);
CREATE INDEX idx_appointments_status ON appointments(status);
```

#### 4.1.3 Availability Table (Optional - for per-day slot configuration)
```sql
CREATE TABLE availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  slots JSONB, -- Array of time slots: ["9:00 AM", "10:00 AM", ...]
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(organization_id, date)
);
```

#### 4.1.4 Organizations/Clinics Mapping Table
```sql
CREATE TABLE organizations (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  clinic_slug VARCHAR(100) UNIQUE NOT NULL, -- e.g., "varna-skin"
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert mapping
INSERT INTO organizations (id, name, clinic_slug) 
VALUES ('org_vsk_001', 'Varna Skin', 'varna-skin');
```

#### 4.1.5 Doctors Table (for auto-assignment)
```sql
CREATE TABLE doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id VARCHAR(100) NOT NULL,
  name VARCHAR(255) NOT NULL,
  specialization VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 5. Data Flow & Business Rules

### 5.1 Appointment Booking Flow

```
1. User fills form on website
   ↓
2. User selects date → Frontend calls GET /api/availability/slots
   ↓
3. Frontend populates time slots dropdown with available slots
   ↓
4. User submits form
   ↓
5. Frontend validates form data
   ↓
6. Frontend calls POST /api/availability/check (double-check slot)
   ↓
7. If available → Frontend calls POST /api/appointments
   ↓
8. Backend:
   a. Maps clinic_id → organization_id
   b. Looks up or creates patient
   c. Auto-assigns doctor
   d. Creates appointment record
   e. Returns appointment_id
   ↓
9. Frontend shows success message with appointment_id
   ↓
10. (Optional) Backend also saves to Google Sheets as backup
```

### 5.2 Patient Auto-Creation Rules
- **Match Criteria:** Match by phone OR email
- **If Match Found:** Use existing patient_id
- **If No Match:** Create new patient record
- **Fields Required:** name, email, phone

### 5.3 Doctor Auto-Assignment Rules
- **Assignment Logic:** Assign doctor with least appointments on that date
- **Fallback:** If no doctors available, set doctor_id to NULL
- **Query:** Count appointments per doctor for that date, order by count ASC, pick first

### 5.4 Availability Calculation Rules
- **Source:** Derived from appointments table
- **Blocked Statuses:** "pending", "confirmed"
- **Available Statuses:** "cancelled", "completed" (these slots are free)
- **Time Format:** Must match exactly (e.g., "10:00 AM" === "10:00 AM")

---

## 6. Frontend Integration Requirements

### 6.1 Environment Variables
Create `.env` file in project root:
```env
VITE_CLINIC_API_BASE=https://[your-project].supabase.co/functions/v1
VITE_CLINIC_API_KEY=your_supabase_anon_key_or_service_role_key
VITE_CLINIC_ID=varna-skin
```

### 6.2 New Service File
Create `src/services/clinicApi.ts` with:
- `getAvailableSlots(date, clinic_id)` function
- `checkAvailability(date, time, clinic_id)` function
- `createAppointment(appointmentData)` function
- Error handling
- TypeScript types

### 6.3 BookAppointment Component Updates
**Required Changes:**
1. Import clinic API service
2. Add state for `availableSlots` and `isLoading`
3. Add `handleDateChange` function to fetch slots when date changes
4. Update `handleSubmit` to:
   - Check availability first
   - Create appointment in clinic app
   - Show appointment_id to user
   - Keep Google Sheets as backup
5. Update time slot dropdown to use `availableSlots` instead of static `timeSlots`
6. Add loading states and error handling

### 6.4 User Experience Enhancements
- Show loading spinner during API calls
- Display real-time availability in time slot dropdown
- Show appointment ID after successful booking
- Handle errors gracefully with user-friendly messages
- Disable form submission during loading

---

## 7. Error Handling Requirements

### 7.1 Error Scenarios

| Scenario | HTTP Status | Response | Frontend Action |
|----------|------------|----------|----------------|
| Missing required fields | 400 | `{success: false, message: "Missing required fields"}` | Show validation error |
| Invalid clinic_id | 400 | `{success: false, message: "Invalid clinic_id"}` | Show error, log issue |
| Slot not available | 200 | `{available: false}` | Prompt user to select different time |
| Database error | 500 | `{success: false, message: "Database error"}` | Show error, retry option |
| Network error | - | Exception | Show error, suggest retry |
| Patient creation failed | 500 | `{success: false, message: "Failed to create patient"}` | Show error, log details |

### 7.2 Retry Logic
- **Network Errors:** Retry up to 3 times with exponential backoff
- **5xx Errors:** Retry once after 2 seconds
- **4xx Errors:** Don't retry, show error to user

### 7.3 Fallback Strategy
- If clinic app API fails → Fall back to Google Sheets only
- Show message: "Appointment request sent. We'll contact you to confirm."
- Log error for monitoring

---

## 8. Security Requirements

### 8.1 Authentication
- **Method:** Bearer Token (API Key)
- **Storage:** Environment variable (never commit to git)
- **Scope:** Read/Write access to appointments, patients tables

### 8.2 Authorization
- Validate `clinic_id` against allowed organizations
- Ensure user can only create appointments for authorized clinics
- Rate limiting: Max 10 requests per minute per IP

### 8.3 Data Validation
- **Input Sanitization:** Sanitize all user inputs
- **SQL Injection Prevention:** Use parameterized queries
- **XSS Prevention:** Escape output in frontend
- **Phone Validation:** Format: `+?[0-9]{10,15}`
- **Email Validation:** Standard email regex
- **Date Validation:** Must be future date, valid format (YYYY-MM-DD)
- **Time Validation:** Must match slot format exactly

### 8.4 CORS Configuration
- Allow requests from website domain only
- Configure in Supabase Edge Functions CORS headers

---

## 9. Testing Requirements

### 9.1 Unit Tests
- Test API service functions
- Test form validation
- Test error handling

### 9.2 Integration Tests
- Test full booking flow
- Test availability checking
- Test patient auto-creation
- Test doctor auto-assignment

### 9.3 Test Scenarios

| Test Case | Expected Result |
|-----------|----------------|
| Book appointment with new patient | Patient created, appointment created |
| Book appointment with existing patient | Use existing patient, create appointment |
| Book unavailable slot | Error message, suggest alternatives |
| Book with invalid email | Validation error |
| Book with invalid phone | Validation error |
| Network failure | Fallback to Google Sheets, show message |
| API timeout | Retry, then fallback |

---

## 10. Monitoring & Logging

### 10.1 Logging Requirements
- Log all API requests (endpoint, timestamp, clinic_id)
- Log errors with full stack trace
- Log appointment creation success/failure
- Log availability checks

### 10.2 Metrics to Track
- Appointment booking success rate
- API response times
- Error rates by endpoint
- Most popular time slots
- Most requested treatments

### 10.3 Alerts
- Alert if API error rate > 5%
- Alert if appointment creation fails > 10 times/hour
- Alert if availability check fails

---

## 11. Deployment Checklist

### 11.1 Backend (Supabase Edge Functions)
- [ ] Deploy `create-appointment` function
- [ ] Deploy `check-availability` function
- [ ] Deploy `get-available-slots` function
- [ ] Set environment variables (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
- [ ] Configure CORS headers
- [ ] Test all endpoints with Postman/curl
- [ ] Set up database indexes
- [ ] Insert organization mapping data

### 11.2 Frontend (Website)
- [ ] Create `.env` file with API credentials
- [ ] Create `src/services/clinicApi.ts`
- [ ] Update `BookAppointment.tsx` component
- [ ] Test booking flow end-to-end
- [ ] Test error scenarios
- [ ] Test on mobile devices
- [ ] Verify Google Sheets backup still works

### 11.3 Database
- [ ] Create all required tables
- [ ] Set up indexes
- [ ] Insert organization/clinic mapping
- [ ] Insert default availability slots (if using availability table)
- [ ] Set up RLS (Row Level Security) policies if needed

---

## 12. API Response Examples

### 12.1 Successful Appointment Creation
```json
{
  "success": true,
  "appointment_id": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Appointment created successfully"
}
```

### 12.2 Availability Check - Available
```json
{
  "available": true,
  "message": "Slot available"
}
```

### 12.3 Availability Check - Not Available
```json
{
  "available": false,
  "message": "Slot not available"
}
```

### 12.4 Available Slots List
```json
{
  "available_slots": [
    "9:00 AM",
    "10:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM"
  ]
}
```

### 12.5 Error Response
```json
{
  "success": false,
  "message": "Invalid clinic_id",
  "error": "Clinic 'invalid-clinic' not found"
}
```

---

## 13. Implementation Priority

### Phase 1: Core Integration (Week 1)
1. Set up database tables
2. Create Supabase Edge Functions
3. Implement basic appointment creation
4. Test with Postman

### Phase 2: Availability Features (Week 2)
1. Implement availability checking
2. Implement slot fetching
3. Update frontend to use real-time slots
4. Test availability flow

### Phase 3: Enhancements (Week 3)
1. Add doctor auto-assignment
2. Add patient auto-creation
3. Add metadata storage
4. Add error handling and fallbacks

### Phase 4: Testing & Deployment (Week 4)
1. Comprehensive testing
2. Performance optimization
3. Security review
4. Production deployment

---

## 14. Support & Maintenance

### 14.1 Documentation
- API documentation (Swagger/OpenAPI)
- Database schema documentation
- Deployment guide
- Troubleshooting guide

### 14.2 Support Contacts
- **Technical Issues:** [Your contact]
- **API Issues:** [API support contact]
- **Database Issues:** [DBA contact]

---

## 15. Future Enhancements

### 15.1 Planned Features
- Email confirmation to patient
- SMS notification to clinic
- Appointment reminder system
- Patient portal for appointment management
- Payment integration
- Video consultation scheduling

### 15.2 Scalability Considerations
- Rate limiting per clinic
- Caching for availability checks
- Queue system for high traffic
- Multi-clinic support expansion

---

## Appendix A: Code Structure

### A.1 Frontend Service File Structure
```
src/
  services/
    clinicApi.ts          # API service functions
    types.ts              # TypeScript types
  pages/
    BookAppointment.tsx   # Updated booking component
```

### A.2 Backend Function Structure
```
supabase/
  functions/
    create-appointment/
      index.ts
    check-availability/
      index.ts
    get-available-slots/
      index.ts
    _shared/
      utils.ts            # Shared utilities
      assign-doctor.ts    # Doctor assignment logic
```

---

## Appendix B: Environment Variables Reference

### B.1 Frontend (.env)
```env
VITE_CLINIC_API_BASE=https://[project].supabase.co/functions/v1
VITE_CLINIC_API_KEY=your_api_key
VITE_CLINIC_ID=varna-skin
```

### B.2 Backend (Supabase Secrets)
```env
SUPABASE_URL=https://[project].supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Status:** Ready for Implementation

