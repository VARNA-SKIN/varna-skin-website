import TreatmentTemplate from "@/components/TreatmentTemplate";

const VitiligoSurgeriesPage = () => {
  const treatmentData = {
    title: "Vitiligo Surgeries",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for restoring confidence and even skin tone. Led by the esteemed Dr. Anusha, our clinic specializes in advanced surgical treatments for vitiligo, a condition characterized by loss of skin pigmentation. With a commitment to cutting-edge technology and personalized care, we offer hope and transformative results for those seeking to address vitiligo and reclaim their natural skin tone.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in vitiligo treatment. With extensive experience and a deep understanding of dermatological science, she leads our team in delivering precise, patient-centered surgical solutions."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that vitiligo affects each individual differently, with unique patterns and needs. Our personalized treatment plans are meticulously crafted to address your specific condition, ensuring optimal repigmentation and skin health."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in dermatological surgery, our clinic offers innovative vitiligo treatments that are both effective and minimally invasive. Our procedures in 2025 utilize state-of-the-art techniques to deliver lasting results with minimal downtime."
      }
    ],
    treatments: [
      {
        title: "Melanocyte Transplantation",
        description: "This advanced surgical technique involves transferring healthy pigment-producing cells (melanocytes) from unaffected areas of your skin to vitiligo-affected areas. Using precise methods like suction blister grafting or split-thickness skin grafting, this procedure promotes repigmentation for stable vitiligo cases."
      },
      {
        title: "Punch Grafting",
        description: "Punch grafting is a highly effective method for small, stable vitiligo patches. Tiny skin grafts from a donor site are placed into depigmented areas, stimulating pigment production. This minimally invasive procedure offers excellent results with minimal scarring."
      },
      {
        title: "Excimer Laser with Grafting",
        description: "Combining excimer laser therapy with grafting enhances repigmentation. The 308 nm excimer laser stimulates melanocytes, while grafting ensures even pigment distribution. This approach is ideal for patients seeking faster results with improved skin tone uniformity."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-surgical serums and creams to support healing and maintain repigmentation. Formulated with ingredients like antioxidants and peptides, these products promote skin recovery and long-term pigment stability."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your vitiligo type, stability, and skin health to design a tailored surgical plan."
      },
      {
        title: "Procedure",
        description: "Performed in our state-of-the-art facility, vitiligo surgeries are precise, typically lasting 1–3 hours depending on the technique, with local anesthesia for comfort."
      },
      {
        title: "Results",
        description: "Repigmentation begins within weeks, with optimal results visible after 3–6 months, depending on the procedure and extent of vitiligo. Multiple sessions may be needed for larger areas."
      },
      {
        title: "Downtime",
        description: "Expect mild redness or swelling for 3–7 days, with detailed aftercare instructions to ensure proper healing and pigment integration."
      }
    ],
    whyMatters: [
      {
        title: "Understanding Vitiligo",
        description: "Vitiligo, characterized by white patches due to melanocyte loss, can significantly impact self-esteem and quality of life."
      },
      {
        title: "Advanced Surgical Solutions",
        description: "In 2025, advanced surgical techniques like melanocyte transplantation and excimer laser-assisted grafting offer effective solutions for stable vitiligo, restoring natural skin tone and confidence."
      },
      {
        title: "Compassionate Care",
        description: "At our clinic, we combine these innovations with compassionate care to help you achieve lasting results."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="vitiligo-surgeries" />;
};

export default VitiligoSurgeriesPage; 