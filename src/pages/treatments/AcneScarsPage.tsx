import TreatmentTemplate from "@/components/TreatmentTemplate";

const AcneScarsPage = () => {
  const treatmentData = {
    title: "Acne & Acne Scars ",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted partner in achieving clear, blemish-free skin. Led by the esteemed Dr. Anusha, our clinic offers state-of-the-art treatments for acne and acne scars, helping you regain confidence with a radiant complexion. With a focus on advanced technology and personalized care, we stand as a beacon of hope for those struggling with acne and its lasting effects.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist renowned for her proficiency in acne and acne scar treatments, brings years of experience and a deep understanding of dermatological science. Her expertise ensures precise, effective solutions tailored to your skin's needs."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that each individual's skin is unique, with varying acne types and scar severity. Our personalized treatment plans are meticulously crafted to address your specific concerns, ensuring a path to clearer, healthier skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs innovative technologies, such as 1726 nm lasers and AI-driven skin analysis, to deliver targeted acne treatments with minimal discomfort and downtime, ensuring optimal results."
      }
    ],
    treatments: [
      {
        title: "Advanced Laser Therapy",
        description: "Our cutting-edge laser treatments, including the Aerolase Neo Elite® and 1726 nm lasers, target acne at its source by reducing sebum production, eliminating bacteria, and minimizing inflammation. These non-invasive therapies also fade acne scars, promoting smoother skin with lasting results."
      },
      {
        title: "Microneedling with PRP",
        description: "This revolutionary treatment combines microneedling with platelet-rich plasma (PRP) to stimulate collagen production, reducing the appearance of acne scars and improving skin texture. PRP enhances healing, delivering a radiant, rejuvenated complexion."
      },
      {
        title: "Chemical Peels",
        description: "Our specialized chemical peels, tailored to your skin type, exfoliate dead skin cells, unclog pores, and reduce acne while diminishing scars. Using advanced formulas like salicylic acid or TCA, these peels improve skin tone and smoothness with minimal downtime."
      },
      {
        title: "Topical and Oral Solutions",
        description: "We offer potent, customized topical treatments, such as clascoterone and retinoids, alongside oral medications when needed, to control acne and prevent scarring. These science-backed solutions ensure long-term skin health and clarity."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, acne severity, and scarring to create a customized treatment plan aligned with your goals."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 15–60 minutes. Lasers and peels are non-invasive, while microneedling with PRP uses numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Acne reduction is visible within days to weeks, with scar improvement appearing after 2–6 sessions, depending on treatment type. Optimal results, including clearer, smoother skin, are achieved over 3–6 months."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or peeling for 1–5 days with peels or microneedling, and little to no downtime with lasers. Detailed aftercare, including SPF 30+ use, ensures optimal healing."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Quality of Life",
        description: "Acne and its scars can affect self-esteem and quality of life, impacting both teenagers and adults. Causes include hormonal changes, stress, and genetics, often leaving persistent scars if untreated."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements like 1726 nm lasers, AI-guided diagnostics, and regenerative therapies like PRP offer precise, effective solutions to control acne and minimize scarring."
      },
      {
        title: "Comprehensive Care",
        description: "At our clinic, we combine these innovations with compassionate care to deliver clear, confident skin."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="acne-scars" />;
};

export default AcneScarsPage;
