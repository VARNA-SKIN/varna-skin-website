import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const TermsAndConditions = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-700">
            Please read these terms carefully before using our services
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Last Updated: January 2025
          </p>
        </div>
      </header>

      {/* Terms & Conditions Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white border border-gray-200 shadow-lg">
            <CardContent className="p-8 md:p-12 space-y-8">
              {/* Acceptance of Terms */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Welcome to Varna Skin, Laser & Hair Transplant Centre ("we," "our," "us," or "the Clinic"). 
                  These Terms and Conditions ("Terms") govern your access to and use of our website{" "}
                  <a 
                    href="https://varnaskin.com" 
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://varnaskin.com
                  </a>{" "}
                  and all related services, including but not limited to appointment booking, 
                  online consultations, and payment processing.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  By accessing or using our website and services, you agree to be bound by these 
                  Terms and Conditions. If you do not agree to these Terms, please do not use 
                  our website or services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  These Terms constitute a legally binding agreement between you and Varna Skin, 
                  Laser & Hair Transplant Centre. We reserve the right to modify these Terms at 
                  any time, and such modifications shall be effective immediately upon posting on 
                  our website. Your continued use of our services after any such modifications 
                  constitutes your acceptance of the updated Terms.
                </p>
              </div>

              {/* Services Offered */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  2. Services Offered
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Varna Skin, Laser & Hair Transplant Centre provides the following services through 
                  our website and clinic:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Dermatology Consultations:</strong> In-clinic consultations with our 
                    qualified dermatologists for various skin, hair, and nail conditions.
                  </li>
                  <li>
                    <strong>Online Consultation Requests:</strong> Facility to request consultations 
                    and seek preliminary advice through our website.
                  </li>
                  <li>
                    <strong>Appointment Booking:</strong> Online appointment scheduling system for 
                    in-clinic visits.
                  </li>
                  <li>
                    <strong>Treatment Services:</strong> Various dermatological treatments including 
                    but not limited to:
                    <ul className="list-circle list-inside ml-6 mt-2 space-y-1 text-gray-600">
                      <li>Laser treatments (hair removal, skin rejuvenation, tattoo removal)</li>
                      <li>Hair transplant procedures</li>
                      <li>Skin treatments (acne, pigmentation, anti-aging)</li>
                      <li>Cosmetic dermatology procedures</li>
                      <li>Aesthetic gynecology services</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Payment Processing:</strong> Secure online payment facility for 
                    consultation fees and treatment charges.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  All services are subject to availability and the professional judgment of our 
                  medical practitioners. We reserve the right to refuse service to anyone for 
                  any reason at any time.
                </p>
              </div>

              {/* Appointment Booking & Confirmation */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  3. Appointment Booking & Confirmation
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Booking Process:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    You can book appointments through our website by providing accurate personal 
                    information, including your name, phone number, email address, and preferred 
                    appointment date and time.
                  </li>
                  <li>
                    Appointment slots are subject to availability. We do not guarantee that your 
                    preferred time slot will be available.
                  </li>
                  <li>
                    All appointment bookings are requests until confirmed by our clinic. We will 
                    send you a confirmation via SMS, email, or phone call.
                  </li>
                  <li>
                    You must arrive at least 10 minutes before your scheduled appointment time. 
                    Late arrivals may result in rescheduling or reduced consultation time.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Confirmation:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Appointment confirmations will be sent to the contact information you provide 
                    during booking.
                  </li>
                  <li>
                    It is your responsibility to ensure that the contact information provided is 
                    accurate and up-to-date.
                  </li>
                  <li>
                    If you do not receive a confirmation within 24 hours of booking, please contact 
                    us to verify your appointment.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Important:</strong> An appointment booking does not guarantee treatment. 
                  All treatments are subject to medical evaluation and the professional discretion 
                  of our doctors. The doctor may recommend different treatment options or refer you 
                  to other specialists if necessary.
                </p>
              </div>

              {/* Payment Terms */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  4. Payment Terms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Payment Methods:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    We accept online payments through Razorpay, our secure payment gateway service 
                    provider. Razorpay supports various payment methods including credit cards, 
                    debit cards, UPI, net banking, and digital wallets.
                  </li>
                  <li>
                    Payment for consultation fees may be required at the time of booking or as 
                    specified during the booking process.
                  </li>
                  <li>
                    Treatment charges may be collected before, during, or after the procedure, as 
                    determined by the clinic.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Razorpay Payment Gateway:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    All online payments are processed securely through Razorpay, a PCI-DSS compliant 
                    payment processor.
                  </li>
                  <li>
                    By using our payment services, you agree to Razorpay's terms and conditions, 
                    which can be found at{" "}
                    <a 
                      href="https://razorpay.com/terms/" 
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://razorpay.com/terms/
                    </a>.
                  </li>
                  <li>
                    We do not store your complete payment card details on our servers. All payment 
                    information is securely transmitted to Razorpay's servers.
                  </li>
                  <li>
                    You are responsible for ensuring that you have sufficient funds or credit 
                    available to complete the payment.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Payment Confirmation:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Upon successful payment, you will receive a payment confirmation via email 
                    and SMS.
                  </li>
                  <li>
                    Please retain the payment receipt/transaction ID for your records and for any 
                    future reference or refund requests.
                  </li>
                  <li>
                    In case of payment failure, your appointment booking may not be confirmed. 
                    Please contact us if you face any payment issues.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Pricing:</strong> All prices displayed on our website are in Indian 
                  Rupees (INR) and are subject to change without prior notice. The final price 
                  charged will be as per the rates applicable at the time of service delivery.
                </p>
              </div>

              {/* Cancellation, Rescheduling & Refund Policy */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  5. Cancellation, Rescheduling & Refund Policy
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Cancellation Policy:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    You may cancel your appointment at least 24 hours before the scheduled time 
                    without any cancellation charges.
                  </li>
                  <li>
                    Cancellations made less than 24 hours before the appointment may be subject 
                    to a cancellation fee, as determined by the clinic.
                  </li>
                  <li>
                    To cancel an appointment, please contact us via phone, email, or through our 
                    website at least 24 hours in advance.
                  </li>
                  <li>
                    No-shows (failure to appear for a scheduled appointment without prior 
                    cancellation) may result in forfeiture of any advance payment made.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Rescheduling Policy:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    You may reschedule your appointment at least 24 hours before the scheduled 
                    time, subject to availability of alternative slots.
                  </li>
                  <li>
                    Rescheduling requests made less than 24 hours before the appointment may be 
                    accommodated based on availability, but may incur additional charges.
                  </li>
                  <li>
                    You can reschedule your appointment by contacting us via phone, email, or 
                    through our website.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Refund Policy:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Consultation Fees:</strong> If you cancel your appointment at least 
                    24 hours in advance, any consultation fee paid will be refunded to the original 
                    payment method within 7-14 business days, subject to payment gateway processing 
                    times.
                  </li>
                  <li>
                    <strong>Treatment Packages:</strong> Refunds for treatment packages or 
                    pre-paid treatment sessions will be processed on a case-by-case basis, 
                    subject to the terms agreed upon at the time of purchase and the extent of 
                    services already rendered.
                  </li>
                  <li>
                    <strong>Completed Services:</strong> No refunds will be provided for services 
                    that have already been rendered or completed.
                  </li>
                  <li>
                    <strong>Medical Reasons:</strong> In case of medical emergencies or conditions 
                    that prevent you from receiving treatment, refund requests will be evaluated 
                    on a case-by-case basis with appropriate medical documentation.
                  </li>
                  <li>
                    <strong>Refund Processing:</strong> All refunds will be processed to the 
                    original payment method used for the transaction. Refund processing times may 
                    vary depending on your bank or payment provider (typically 7-14 business days).
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Clinic Cancellation:</strong> In the rare event that we need to cancel 
                  or reschedule your appointment due to unforeseen circumstances (such as doctor 
                  unavailability, emergencies, or technical issues), we will notify you as soon as 
                  possible and offer alternative appointment slots or a full refund of any advance 
                  payment made.
                </p>
              </div>

              {/* No Medical Emergency Disclaimer */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  6. No Medical Emergency Disclaimer
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>IMPORTANT MEDICAL DISCLAIMER:</strong>
                </p>
                <p className="text-gray-700 leading-relaxed mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                  Our website and online services are <strong>NOT</strong> intended for medical 
                  emergencies. If you are experiencing a medical emergency, severe allergic reaction, 
                  difficulty breathing, chest pain, or any life-threatening condition, please:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Call emergency services immediately:</strong> Dial 108 (India emergency 
                    number) or visit the nearest emergency room or hospital.
                  </li>
                  <li>
                    <strong>Do NOT use our website or online booking system for emergencies.</strong>
                  </li>
                  <li>
                    Our online consultation requests and appointment booking system are for 
                    non-emergency, routine dermatological consultations only.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Limitation of Online Services:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Online consultation requests are preliminary and do not constitute a formal 
                    medical diagnosis or treatment plan.
                  </li>
                  <li>
                    A proper diagnosis and treatment plan can only be provided after an in-person 
                    consultation with our qualified dermatologists.
                  </li>
                  <li>
                    We do not provide emergency medical services through our website or online 
                    consultation system.
                  </li>
                  <li>
                    For urgent but non-emergency concerns, please contact our clinic directly by 
                    phone during clinic hours.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  By using our services, you acknowledge and agree that our website and online 
                  services are not a substitute for emergency medical care, and you will seek 
                  appropriate emergency medical attention when necessary.
                </p>
              </div>

              {/* Accuracy of Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  7. Accuracy of Information Provided by Users
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Your Responsibility:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    You are responsible for providing accurate, complete, and truthful information 
                    when booking appointments, requesting consultations, or using our services.
                  </li>
                  <li>
                    You must provide correct personal details, including your name, phone number, 
                    email address, and any medical history or information relevant to your consultation.
                  </li>
                  <li>
                    Providing false, inaccurate, or misleading information may result in:
                    <ul className="list-circle list-inside ml-6 mt-2 space-y-1 text-gray-600">
                      <li>Cancellation of your appointment</li>
                      <li>Refusal of service</li>
                      <li>Legal action if such information causes harm or loss</li>
                    </ul>
                  </li>
                  <li>
                    You must update your contact information if it changes, to ensure you receive 
                    appointment confirmations and important communications.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Medical Information:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    When providing medical history or describing symptoms, please be as accurate 
                    and complete as possible to help our doctors provide appropriate care.
                  </li>
                  <li>
                    Failure to disclose relevant medical information, allergies, or current 
                    medications may affect the quality of care and could pose health risks.
                  </li>
                  <li>
                    You are responsible for informing our doctors about any changes in your health 
                    condition, medications, or allergies between appointments.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We are not liable for any consequences arising from inaccurate, incomplete, or 
                  false information provided by you. You agree to indemnify and hold us harmless 
                  from any claims, damages, or losses resulting from your provision of inaccurate 
                  information.
                </p>
              </div>

              {/* Intellectual Property */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  8. Intellectual Property
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Ownership:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    All content on our website, including but not limited to text, graphics, logos, 
                    images, photographs, videos, software, and design elements, is the property of 
                    Varna Skin, Laser & Hair Transplant Centre or its content suppliers and is 
                    protected by Indian copyright, trademark, and other intellectual property laws.
                  </li>
                  <li>
                    The "Varna Skin, Laser & Hair Transplant Centre" name, logo, and all related 
                    marks are trademarks or registered trademarks of the clinic.
                  </li>
                  <li>
                    You may not reproduce, distribute, modify, create derivative works of, publicly 
                    display, publicly perform, republish, download, store, or transmit any of the 
                    material on our website without our prior written consent.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Permitted Use:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    You may view, download, and print pages from our website for your personal, 
                    non-commercial use only.
                  </li>
                  <li>
                    You may share links to our website on social media or other platforms, provided 
                    you do not misrepresent our services or create confusion about our brand.
                  </li>
                  <li>
                    Any unauthorized use of our intellectual property may violate copyright, trademark, 
                    and other laws and may result in legal action.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>User-Generated Content:</strong> If you submit any content to us (such as 
                  reviews, testimonials, or feedback), you grant us a non-exclusive, royalty-free, 
                  perpetual, and worldwide license to use, reproduce, modify, and display such content 
                  for our business purposes, including marketing and promotional activities.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  9. Limitation of Liability
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Service Limitations:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    While we strive to provide accurate information and quality services, we do not 
                    guarantee that our website will be error-free, uninterrupted, or free from 
                    viruses or other harmful components.
                  </li>
                  <li>
                    We are not responsible for any technical issues, system failures, or 
                    interruptions that may affect your ability to access our website or services.
                  </li>
                  <li>
                    We do not guarantee that appointment slots will always be available or that 
                    your preferred time will be confirmed.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Medical Services:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    All medical treatments and procedures carry inherent risks. While we follow 
                    standard medical practices and safety protocols, we cannot guarantee specific 
                    treatment outcomes or results.
                  </li>
                  <li>
                    Individual results may vary based on various factors including skin type, medical 
                    history, lifestyle, and adherence to post-treatment care instructions.
                  </li>
                  <li>
                    We are not liable for any complications, side effects, or unsatisfactory results 
                    that may occur despite following standard medical practices, unless such 
                    complications result from our negligence or willful misconduct.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Third-Party Services:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    We are not responsible for the actions, services, or policies of third-party 
                    service providers, including but not limited to Razorpay (payment gateway), hosting 
                    providers, or other technology partners.
                  </li>
                  <li>
                    We are not liable for any issues, losses, or damages arising from payment 
                    processing failures, technical glitches, or security breaches on third-party 
                    platforms.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Limitation of Damages:</strong>
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To the maximum extent permitted by applicable law, Varna Skin, Laser & Hair 
                  Transplant Centre, its doctors, staff, and affiliates shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including but not 
                  limited to loss of profits, data, use, goodwill, or other intangible losses, 
                  resulting from:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>Your use or inability to use our website or services</li>
                  <li>Any unauthorized access to or use of our servers or your personal information</li>
                  <li>Any errors or omissions in our website content</li>
                  <li>Any interruption or cessation of transmission to or from our website</li>
                  <li>Any bugs, viruses, or other harmful code transmitted through our website</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Our total liability to you for all claims arising from or related to the use of 
                  our website or services shall not exceed the amount you paid to us in the 12 
                  months preceding the claim, or INR 10,000, whichever is lower.
                </p>
              </div>

              {/* Governing Law */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  10. Governing Law and Jurisdiction
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These Terms and Conditions shall be governed by and construed in accordance with 
                  the laws of India, without regard to its conflict of law provisions.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Jurisdiction:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Any disputes, claims, or controversies arising out of or relating to these 
                    Terms, our website, or our services shall be subject to the exclusive 
                    jurisdiction of the courts in Kurnool, Andhra Pradesh, India.
                  </li>
                  <li>
                    You agree to submit to the personal jurisdiction of such courts and waive any 
                    objection to venue in such courts.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Compliance with Indian Laws:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Our services are provided in compliance with applicable Indian laws, including 
                    but not limited to the Information Technology Act, 2000, the Consumer Protection 
                    Act, 2019, and healthcare regulations.
                  </li>
                  <li>
                    If any provision of these Terms is found to be invalid or unenforceable by a 
                    court of competent jurisdiction, such provision shall be severed from these 
                    Terms, and the remaining provisions shall remain in full force and effect.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Dispute Resolution:</strong> In the event of any dispute, we encourage 
                  you to first contact us directly to seek an amicable resolution. If a dispute 
                  cannot be resolved amicably, it shall be resolved through appropriate legal 
                  proceedings in accordance with Indian law.
                </p>
              </div>

              {/* Changes to Terms */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  11. Changes to Terms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We reserve the right to modify, update, or change these Terms and Conditions at 
                  any time without prior notice. Changes will be effective immediately upon posting 
                  on our website with an updated "Last Updated" date.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Notification of Changes:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    For material changes to these Terms, we will make reasonable efforts to notify 
                    you through:
                    <ul className="list-circle list-inside ml-6 mt-2 space-y-1 text-gray-600">
                      <li>Email notification (if you have provided your email address)</li>
                      <li>Prominent notice on our website</li>
                      <li>SMS notification (if you have provided your phone number)</li>
                    </ul>
                  </li>
                  <li>
                    It is your responsibility to review these Terms periodically to stay informed 
                    of any updates.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Continued Use:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    Your continued use of our website and services after any changes to these 
                    Terms constitutes your acceptance of the modified Terms.
                  </li>
                  <li>
                    If you do not agree to the modified Terms, you must discontinue using our 
                    website and services.
                  </li>
                  <li>
                    If you have an existing appointment or ongoing treatment, the Terms in effect 
                    at the time of booking or service initiation will generally apply, unless 
                    otherwise specified.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We recommend that you bookmark this page and review these Terms regularly to 
                  ensure you are aware of any changes.
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  12. Contact Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions, concerns, or requests regarding these Terms and 
                  Conditions or our services, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                  <p className="text-gray-700">
                    <strong>Varna Skin, Laser & Hair Transplant Centre</strong>
                  </p>
                  <p className="text-gray-700">
                    <strong>Address:</strong> 1st floor, above CumexDiagnostics,<br />
                    Palakottalu, Gayatrisestates,<br />
                    Kurnool - 518002, Andhra Pradesh, India
                  </p>
                  <p className="text-gray-700">
                    <strong>Phone:</strong>{" "}
                    <a href="tel:+918247534133" className="text-primary hover:underline">
                      +91 82475 34133
                    </a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Email:</strong>{" "}
                    <a 
                      href="mailto:contact@varnaskin.com" 
                      className="text-primary hover:underline"
                    >
                      contact@varnaskin.com
                    </a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Website:</strong>{" "}
                    <a 
                      href="https://varnaskin.com" 
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://varnaskin.com
                    </a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Clinic Hours:</strong> Monday - Saturday: 10:00 AM - 8:00 PM, 
                    Sunday: 10:00 AM - 12:00 PM
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed mt-4">
                  We will make reasonable efforts to respond to your inquiries within 2-3 business 
                  days. For urgent matters, please contact us by phone during clinic hours.
                </p>
              </div>

              {/* Closing Statement */}
              <div className="border-t border-gray-200 pt-6 mt-8">
                <p className="text-gray-600 text-sm italic">
                  By using our website and services, you acknowledge that you have read, understood, 
                  and agree to be bound by these Terms and Conditions. If you do not agree to these 
                  Terms, please do not use our website or services.
                </p>
                <p className="text-gray-600 text-sm italic mt-2">
                  These Terms and Conditions are effective as of January 2025 and apply to all 
                  users of our website and services.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Links */}
          <div className="mt-8 text-center space-x-4">
            <Link 
              to="/privacy-policy" 
              className="text-primary hover:text-accent underline font-medium"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-400">|</span>
            <Link 
              to="/contact" 
              className="text-primary hover:text-accent underline font-medium"
            >
              Contact Us
            </Link>
            <span className="text-gray-400">|</span>
            <Link 
              to="/" 
              className="text-primary hover:text-accent underline font-medium"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsAndConditions;
