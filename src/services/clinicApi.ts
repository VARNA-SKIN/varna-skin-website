// Clinic Management App API Service
// Integration with Supabase Edge Functions

const API_BASE = import.meta.env.VITE_CLINIC_API_BASE || 
  "https://ufitxcjsfgopnebpcghr.supabase.co/functions/v1";

const API_KEY = import.meta.env.VITE_CLINIC_API_KEY || "";

// Helper function to get headers with proper authentication
const getHeaders = () => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    "apikey": API_KEY,
  };
  
  // Add Authorization header if API key is available
  // Supabase Edge Functions can use either apikey header or Authorization Bearer
  if (API_KEY) {
    headers["Authorization"] = `Bearer ${API_KEY}`;
  }
  
  return headers;
};

export interface AppointmentData {
  clinic_id: string;
  doctor_id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  treatment: string;
  date: string;
  time: string;
}

export interface AvailabilityCheck {
  available: boolean;
  message: string;
}

export interface AppointmentResponse {
  success: boolean;
  appointment_id?: string;
  message: string;
  error?: string;
}

export interface AvailableSlotsResponse {
  available_slots: string[];
  error?: string;
}

export interface Doctor {
  id: string;
  first_name: string;
  last_name: string;
  specialization?: string;
}

/**
 * Get available doctors for a clinic
 * Fetches doctors from user_profiles where role = 'doctor'
 */
export async function getDoctors(clinic_id: string = "varna-skin"): Promise<Doctor[]> {
  try {
    const response = await fetch(`${API_BASE}/get-doctors?clinic_id=${clinic_id}`, {
      method: "GET",
      headers: getHeaders(),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to fetch doctors");
    }

    const data = await response.json();
    return data.doctors || [];
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
}

/**
 * Get available time slots for a specific date and doctor
 */
export async function getAvailableSlots(
  doctor_id: string,
  date: string,
  clinic_id: string = "varna-skin"
): Promise<string[]> {
  try {
    const response = await fetch(
      `${API_BASE}/get-available-slots?doctor_id=${doctor_id}&date=${date}&clinic_id=${clinic_id}`,
      {
        method: "GET",
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to get available slots");
    }

    const data: AvailableSlotsResponse = await response.json();
    return data.available_slots || [];
  } catch (error) {
    console.error("Error getting available slots:", error);
    // Return default slots as fallback
    return [
      "9:00 AM",
      "10:00 AM",
      "11:00 AM",
      "12:00 PM",
      "1:00 PM",
      "2:00 PM",
      "3:00 PM",
      "4:00 PM",
      "5:00 PM",
    ];
  }
}

/**
 * Check if a specific date/time slot is available
 */
export async function checkAvailability(
  doctor_id: string,
  date: string,
  time: string,
  clinic_id: string = "varna-skin"
): Promise<AvailabilityCheck> {
  try {
    const response = await fetch(`${API_BASE}/check-availability`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        clinic_id,
        doctor_id,
        date,
        time,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to check availability");
    }

    const data: AvailabilityCheck = await response.json();
    return data;
  } catch (error) {
    console.error("Error checking availability:", error);
    return {
      available: false,
      message: error instanceof Error ? error.message : "Failed to check availability",
    };
  }
}

/**
 * Create a new appointment
 */
export async function createAppointment(
  appointmentData: AppointmentData
): Promise<AppointmentResponse> {
  try {
    const response = await fetch(`${API_BASE}/create-appointment`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(appointmentData),
    });

    const data: AppointmentResponse = await response.json();

    if (!response.ok || !data.success) {
      // Include error details if available
      const errorMessage = data.error || data.message || "Failed to create appointment";
      const errorDetails = (data as any).details ? ` - ${(data as any).details}` : "";
      throw new Error(`${errorMessage}${errorDetails}`);
    }

    return data;
  } catch (error) {
    console.error("Error creating appointment:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create appointment",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

