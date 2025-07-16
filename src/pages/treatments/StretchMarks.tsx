import TreatmentTemplate from "@/components/TreatmentTemplate";

const StretchMarks = () => {
  const treatmentData = {
    title: "Stretch Marks",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving smooth, confident skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced treatments for stretch marks. With a commitment to cutting-edge technology and exceptional patient care, we offer hope and transformative results for those seeking to reduce the appearance of stretch marks and restore skin confidence.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in treating stretch marks. With extensive experience and a deep understanding of skin science, she leads our team in delivering personalized, results-driven care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that stretch marks vary in appearance and cause, from pregnancy to weight changes or hormonal shifts. Our customized treatment plans are carefully designed to address your unique skin concerns, ensuring a path to smoother, more even-toned skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Our clinic leverages the latest advancements in dermatological technology, offering innovative treatments that are both effective and minimally invasive. We prioritize your comfort and aim for minimal downtime, helping you return to your routine with confidence."
      }
    ],
    treatments: [
      {
        title: "Advanced Laser Therapy",
        description: "Harness the power of state-of-the-art laser technology to reduce stretch marks. Our advanced lasers, such as the Aerolase Neo Elite® and 1726 nm lasers, stimulate collagen production and resurface skin, fading stretch marks and improving texture. These treatments target both new (red) and mature (white) stretch marks for comprehensive results."
      },
      {
        title: "Microneedling with PRP",
        description: "This revolutionary combination of microneedling and platelet-rich plasma (PRP) therapy promotes skin regeneration. By stimulating collagen and elastin, this treatment reduces the visibility of stretch marks and enhances overall skin firmness, delivering a smoother, rejuvenated appearance."
      },
      {
        title: "Fractional CO2 Laser",
        description: "Our fractional CO2 laser treatments precisely target stretch marks, promoting skin renewal by stimulating collagen remodeling. This approach is highly effective for mature stretch marks, improving skin texture and reducing discoloration with minimal downtime."
      },
      {
        title: "Topical Solutions",
        description: "We offer specialized creams and serums formulated with ingredients like retinoids, hyaluronic acid, and peptides to support skin repair and hydration. These topical treatments complement in-clinic procedures, helping to fade stretch marks and maintain long-term skin health."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin, discuss your goals, and create a personalized treatment plan."
      },
      {
        title: "Procedure",
        description: "Treatments are performed in our elegant, state-of-the-art facility, designed for your comfort and safety. Most procedures take 30–60 minutes, with minimal discomfort."
      },
      {
        title: "Results",
        description: "Visible improvements typically appear after 2–4 sessions, with optimal results after a full treatment course. Stretch marks fade, and skin texture becomes smoother and more even."
      },
      {
        title: "Downtime",
        description: "Most treatments involve minimal downtime, with mild redness or swelling resolving within 1–3 days. We provide detailed aftercare to maximize results."
      }
    ],
    whyMatters: [
      {
        title: "Understanding Stretch Marks",
        description: "Stretch marks, caused by rapid skin stretching during pregnancy, weight changes, or growth spurts, can affect confidence. In 2025, advancements like fractional lasers and regenerative therapies (e.g., PRP) offer effective solutions to minimize their appearance."
      },
      {
        title: "Patient-Centered Approach",
        description: "At our clinic, we combine these innovations with a patient-centered approach to help you feel confident in your skin."
      },
      {
        title: "Transform Your Skin",
        description: "Transform your skin with confidence! Let our experts guide you through personalized stretch marks treatments tailored to you."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="stretch-marks" />;
};

export default StretchMarks; 