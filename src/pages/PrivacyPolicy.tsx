import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const PrivacyPolicy = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-700">
            Your privacy and data security are our top priorities
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Last Updated: January 2025
          </p>
        </div>
      </header>

      {/* Privacy Policy Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white border border-gray-200 shadow-lg">
            <CardContent className="p-8 md:p-12 space-y-8">
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  1. Introduction
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Welcome to Varna Skin, Laser & Hair Transplant Centre ("we," "our," or "us"). 
                  We are committed to protecting your privacy and ensuring the security of your 
                  personal information. This Privacy Policy explains how we collect, use, disclose, 
                  and safeguard your information when you visit our website{" "}
                  <a 
                    href="https://varnaskin.com" 
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://varnaskin.com
                  </a>{" "}
                  and use our services, including appointment booking and online payment facilities.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This Privacy Policy is compliant with the Information Technology Act, 2000, 
                  and the Information Technology (Reasonable Security Practices and Procedures and Sensitive 
                  Personal Data or Information) Rules, 2011 of India. By using our website and 
                  services, you consent to the collection and use of information in accordance with 
                  this policy.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  2. Information We Collect
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We collect information that you provide directly to us when you:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Book an Appointment:</strong> We collect your name, phone number, 
                    email address, appointment date and time preferences, and any additional 
                    information you provide regarding your medical concerns or consultation needs.
                  </li>
                  <li>
                    <strong>Request Online Consultation:</strong> We collect your name, contact 
                    details, and information about your skin or hair concerns to facilitate 
                    consultation requests.
                  </li>
                  <li>
                    <strong>Make Online Payments:</strong> When you make payments through our 
                    website, we collect payment-related information. However, all payment data 
                    is securely processed by Razorpay, our payment service provider, and we do 
                    not store your complete payment card details on our servers.
                  </li>
                  <li>
                    <strong>Contact Us:</strong> When you reach out to us through contact forms, 
                    email, or phone, we collect the information you provide, including your name, 
                    email address, phone number, and message content.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We may also automatically collect certain information when you visit our website, 
                  such as your IP address, browser type, device information, pages visited, and 
                  time spent on pages. This information helps us improve our website functionality 
                  and user experience.
                </p>
              </div>

              {/* How We Use User Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  3. How We Use Your Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Appointment Management:</strong> To schedule, confirm, reschedule, 
                    or cancel your appointments and send you appointment reminders.
                  </li>
                  <li>
                    <strong>Service Delivery:</strong> To provide dermatology and consultation 
                    services, respond to your inquiries, and communicate with you about your 
                    treatment plans.
                  </li>
                  <li>
                    <strong>Payment Processing:</strong> To process payments for services and 
                    maintain payment records as required by law.
                  </li>
                  <li>
                    <strong>Communication:</strong> To send you important updates about your 
                    appointments, treatment information, clinic updates, and respond to your 
                    queries.
                  </li>
                  <li>
                    <strong>Legal Compliance:</strong> To comply with applicable laws, regulations, 
                    and legal processes, including maintaining medical records as required by 
                    healthcare regulations in India.
                  </li>
                  <li>
                    <strong>Website Improvement:</strong> To analyze website usage patterns, 
                    improve our website functionality, and enhance user experience.
                  </li>
                  <li>
                    <strong>Security:</strong> To protect against fraud, unauthorized access, 
                    and other security threats.
                  </li>
                </ul>
              </div>

              {/* Payment Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  4. Payment Information and Razorpay
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When you make payments through our website, we use Razorpay, a secure payment 
                  gateway service provider, to process your transactions. Razorpay is a 
                  PCI-DSS compliant payment processor that handles all payment data securely.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Important:</strong> We do not store your complete credit card, debit 
                  card, or other payment instrument details on our servers. All payment 
                  information, including card numbers, CVV, and expiration dates, is directly 
                  transmitted to Razorpay's secure servers using industry-standard encryption 
                  protocols.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We only receive and store payment metadata from Razorpay, such as:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>Transaction ID and payment status</li>
                  <li>Amount paid and payment date</li>
                  <li>Payment method used (card, UPI, net banking, etc.)</li>
                  <li>Last 4 digits of your card (for card payments) - for your reference only</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Razorpay's privacy practices are governed by their own privacy policy. We 
                  encourage you to review Razorpay's privacy policy at{" "}
                  <a 
                    href="https://razorpay.com/privacy/" 
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://razorpay.com/privacy/
                  </a>{" "}
                  to understand how they handle your payment information.
                </p>
              </div>

              {/* Data Security Measures */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  5. Data Security Measures
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We implement reasonable security practices and procedures to protect your 
                  personal information from unauthorized access, alteration, disclosure, or 
                  destruction. Our security measures include:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Encryption:</strong> We use SSL/TLS encryption to protect data 
                    transmission between your browser and our servers.
                  </li>
                  <li>
                    <strong>Secure Servers:</strong> Your personal information is stored on 
                    secure servers with restricted access controls.
                  </li>
                  <li>
                    <strong>Access Controls:</strong> Only authorized personnel have access to 
                    your personal information, and they are bound by confidentiality obligations.
                  </li>
                  <li>
                    <strong>Regular Security Audits:</strong> We conduct regular security 
                    assessments and updates to protect against vulnerabilities.
                  </li>
                  <li>
                    <strong>Payment Security:</strong> All payment transactions are processed 
                    through Razorpay's secure, PCI-DSS compliant infrastructure.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  While we strive to protect your personal information, no method of transmission 
                  over the internet or electronic storage is 100% secure. We cannot guarantee 
                  absolute security, but we are committed to using commercially reasonable 
                  security measures to protect your data.
                </p>
              </div>

              {/* Sharing of Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  6. Sharing of Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Service Providers:</strong> We may share your information with 
                    trusted service providers who assist us in operating our website and 
                    providing services, such as:
                    <ul className="list-circle list-inside ml-6 mt-2 space-y-1">
                      <li>
                        <strong>Razorpay:</strong> For processing online payments securely
                      </li>
                      <li>
                        <strong>Hosting Providers:</strong> For website hosting and maintenance
                      </li>
                      <li>
                        <strong>Communication Services:</strong> For sending appointment 
                        reminders and notifications
                      </li>
                    </ul>
                    These service providers are contractually obligated to protect your 
                    information and use it only for the purposes we specify.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> We may disclose your information if 
                    required by law, court order, or government regulation, or to protect our 
                    rights, property, or safety, or that of our patients or others.
                  </li>
                  <li>
                    <strong>Medical Records:</strong> As a healthcare provider, we may share 
                    your medical information with other healthcare professionals involved in 
                    your treatment, as permitted by applicable healthcare regulations.
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In the event of a merger, acquisition, 
                    or sale of assets, your information may be transferred to the acquiring 
                    entity, subject to the same privacy protections.
                  </li>
                </ul>
              </div>

              {/* Cookies and Tracking */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  7. Cookies and Tracking Technologies
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our website uses cookies and similar tracking technologies to enhance your 
                  browsing experience and analyze website traffic. Cookies are small text files 
                  stored on your device when you visit our website.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Types of Cookies We Use:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Essential Cookies:</strong> Required for the website to function 
                    properly, such as maintaining your session and security.
                  </li>
                  <li>
                    <strong>Analytics Cookies:</strong> Help us understand how visitors interact 
                    with our website by collecting anonymous usage statistics.
                  </li>
                  <li>
                    <strong>Functional Cookies:</strong> Remember your preferences and settings 
                    to provide a personalized experience.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You can control cookies through your browser settings. However, disabling 
                  certain cookies may affect the functionality of our website. We use basic 
                  website analytics to improve our services and do not use cookies for 
                  advertising or tracking purposes beyond website analytics.
                </p>
              </div>

              {/* User Rights and Consent */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  8. Your Rights and Consent
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Under the Information Technology Act, 2000 and related rules, you have the 
                  following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Right to Access:</strong> You can request access to the personal 
                    information we hold about you.
                  </li>
                  <li>
                    <strong>Right to Correction:</strong> You can request correction of any 
                    inaccurate or incomplete personal information.
                  </li>
                  <li>
                    <strong>Right to Withdraw Consent:</strong> You can withdraw your consent 
                    for data processing at any time, subject to legal and contractual 
                    obligations.
                  </li>
                  <li>
                    <strong>Right to Grievance:</strong> You have the right to file a complaint 
                    with us or the relevant data protection authority if you believe your 
                    privacy rights have been violated.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Consent:</strong> By using our website and services, you consent to 
                  the collection, use, and disclosure of your information as described in this 
                  Privacy Policy. If you do not agree with this policy, please do not use our 
                  website or services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  To exercise any of these rights, please contact us using the contact 
                  information provided at the end of this policy.
                </p>
              </div>

              {/* Data Retention */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  9. Data Retention
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We retain your personal information for as long as necessary to fulfill the 
                  purposes outlined in this Privacy Policy, unless a longer retention period is 
                  required or permitted by law.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>
                    <strong>Medical Records:</strong> As required by healthcare regulations in 
                    India, we retain medical records and appointment information for the 
                    prescribed period as per applicable laws.
                  </li>
                  <li>
                    <strong>Payment Records:</strong> Payment transaction records are retained 
                    as required by financial and tax regulations.
                  </li>
                  <li>
                    <strong>Contact Information:</strong> We may retain your contact information 
                    for communication purposes until you request its deletion or withdraw consent.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  When personal information is no longer needed, we will securely delete or 
                  anonymize it in accordance with our data retention policies and applicable laws.
                </p>
              </div>

              {/* Updates to Privacy Policy */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  10. Updates to This Privacy Policy
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our 
                  practices, technology, legal requirements, or other factors. We will notify you 
                  of any material changes by:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-4">
                  <li>Posting the updated policy on our website with a new "Last Updated" date</li>
                  <li>Sending you an email notification if you have provided your email address</li>
                  <li>Displaying a prominent notice on our website for significant changes</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We encourage you to review this Privacy Policy periodically to stay informed 
                  about how we protect your information. Your continued use of our website and 
                  services after any changes constitutes your acceptance of the updated Privacy Policy.
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">
                  11. Contact Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions, concerns, or requests regarding this Privacy Policy 
                  or our data practices, please contact us:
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
                </div>
                <p className="text-gray-700 leading-relaxed mt-4">
                  We will respond to your inquiries within a reasonable timeframe and in 
                  accordance with applicable laws.
                </p>
              </div>

              {/* Closing Statement */}
              <div className="border-t border-gray-200 pt-6 mt-8">
                <p className="text-gray-600 text-sm italic">
                  This Privacy Policy is effective as of January 2025 and applies to all 
                  information collected by Varna Skin, Laser & Hair Transplant Centre through 
                  our website and services. By using our services, you acknowledge that you have 
                  read and understood this Privacy Policy.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Links */}
          <div className="mt-8 text-center space-x-4">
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

export default PrivacyPolicy;
