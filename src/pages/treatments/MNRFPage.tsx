import TreatmentTemplate from "@/components/TreatmentTemplate";

const MNRFPage = () => {
  const treatmentData = {
    title: "Microneedling Radiofrequency (MNRF)",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for radiant, rejuvenated skin. Led by the esteemed Dr. Anusha, our clinic specializes in Microneedling Radiofrequency (MNRF) treatment, a cutting-edge procedure to address acne scars, wrinkles, stretch marks, and more. With a commitment to advanced technology and personalized care, we offer transformative results for those seeking smoother, firmer, and youthful skin.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in MNRF treatments. With extensive experience and a deep understanding of dermatological science, she leads our team in delivering precise, patient-centered care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns—such as acne scars, fine lines, or skin laxity—vary from person to person. Our personalized MNRF treatment plans are meticulously crafted to address your unique needs, ensuring optimal results tailored to your skin type and goals."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses state-of-the-art MNRF devices, such as the Secret™ RF system, to combine microneedling with radiofrequency energy. This minimally invasive treatment delivers precise results with minimal downtime, suitable for all skin types."
      }
    ],
    treatments: [
      {
        title: "Microneedling Radiofrequency (MNRF)",
        description: "MNRF combines microneedling with radiofrequency energy to stimulate collagen and elastin production. Using a handheld device with fine, insulated needles, it creates controlled micro-injuries in the skin while delivering RF energy to deeper layers, promoting skin tightening, scar reduction, and improved texture. This treatment is ideal for acne scars, wrinkles, stretch marks, and enlarged pores."
      },
      {
        title: "MNRF with Platelet-Rich Plasma (PRP)",
        description: "Enhance your MNRF results with PRP therapy, where your own platelet-rich plasma is applied post-treatment to accelerate healing and boost collagen production. This combination is highly effective for acne scars, fine lines, and overall skin rejuvenation, delivering a radiant complexion."
      },
      {
        title: "Targeted MNRF for Body Areas",
        description: "Beyond the face, MNRF is versatile for body areas like the abdomen, buttocks, or décolletage. It reduces stretch marks, tightens loose skin, and improves texture, making it a comprehensive solution for full-body rejuvenation."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment serums and creams, formulated with ingredients like hyaluronic acid, vitamin C, and peptides, to soothe the skin, enhance healing, and maintain long-lasting results."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin concerns, medical history, and goals to design a customized MNRF plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, MNRF sessions take 30–60 minutes. The skin is cleansed, a numbing cream is applied, and a conductivity gel ensures smooth RF energy delivery. The procedure is minimally invasive with minimal discomfort."
      },
      {
        title: "Results",
        description: "Visible improvements in skin texture and tightness appear within 2–4 weeks, with optimal results after 3–6 sessions, spaced 4–6 weeks apart. Acne scars, wrinkles, and stretch marks diminish, revealing smoother, firmer skin."
      },
      {
        title: "Downtime",
        description: "Expect mild redness, swelling, or tiny crusts for 1–3 days, which resolve quickly. Detailed aftercare, including sun protection and gentle skincare, ensures proper healing."
      }
    ],
    whyMatters: [
      {
        title: "Revolutionary Treatment",
        description: "Microneedling Radiofrequency (MNRF) is a revolutionary, non-surgical treatment that addresses a wide range of skin concerns, including acne scars, fine lines, wrinkles, stretch marks, and enlarged pores."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced MNRF devices deliver precise RF energy to deeper skin layers, stimulating collagen and elastin for long-lasting rejuvenation. Safe for all skin types, MNRF offers minimal downtime and is ideal for those seeking effective results without invasive procedures."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine this innovative technology with personalized care to help you achieve a youthful, radiant complexion."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="mnrf-treatment" />;
};

export default MNRFPage; 