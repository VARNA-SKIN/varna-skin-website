import TreatmentTemplate from "@/components/TreatmentTemplate";

const RFRemovalPage = () => {
  const treatmentData = {
    title: "Corn/Wart/Skin Tag Removal by RF",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted partner in achieving smooth, flawless skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced radiofrequency (RF) treatments for the safe and effective removal of corns, warts, and skin tags. With a focus on cutting-edge technology and a commitment to exceptional results, we offer hope and confidence to those seeking to address these common skin imperfections.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a renowned dermatologist and aesthetic specialist, brings extensive expertise in treating corns, warts, and skin tags. With years of experience and a deep understanding of dermatological science, she leads our team in delivering precise, patient-centered care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that each skin concern—whether a painful corn, persistent wart, or bothersome skin tag—is unique. Our personalized treatment plans are meticulously crafted to address your specific needs, ensuring effective removal and optimal skin health."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in radiofrequency (RF) technology, our clinic offers minimally invasive treatments that deliver precise results with minimal discomfort and downtime. Our RF procedures are at the forefront of dermatological innovation in 2025."
      }
    ],
    treatments: [
      {
        title: "Radiofrequency (RF) Ablation",
        description: "Experience the precision of RF ablation, a non-surgical technique that uses controlled radiofrequency energy to remove corns, warts, and skin tags. This method targets unwanted tissue with minimal impact on surrounding skin, ensuring a smooth, scar-free result. Ideal for all skin types, RF ablation is quick and effective."
      },
      {
        title: "Cryotherapy with RF Enhancement",
        description: "For stubborn warts, we combine cryotherapy (freezing) with RF technology to enhance precision and efficacy. This dual approach destroys wart tissue while minimizing recurrence, offering a comprehensive solution for viral warts caused by HPV."
      },
      {
        title: "Electrosurgery with RF",
        description: "Our advanced RF-based electrosurgery precisely removes skin tags and corns by delivering targeted energy to the affected area. This technique ensures clean removal with minimal bleeding and rapid healing, ideal for small to medium skin growths."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment serums and creams to promote healing and prevent irritation. Formulated with soothing ingredients like aloe vera and peptides, these products support skin recovery and maintain long-term smoothness."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin concern, discuss your goals, and design a tailored treatment plan."
      },
      {
        title: "Procedure",
        description: "Performed in our state-of-the-art facility, RF treatments are quick (10–30 minutes), minimally invasive, and designed for comfort, often requiring only local anesthesia."
      },
      {
        title: "Results",
        description: "Most corns, warts, and skin tags are removed in a single session, with smoother skin visible immediately. Full healing occurs within 1–2 weeks, with minimal scarring."
      },
      {
        title: "Downtime",
        description: "Expect mild redness or swelling for 1–3 days, with detailed aftercare instructions to ensure optimal recovery."
      }
    ],
    whyMatters: [
      {
        title: "Understanding Skin Imperfections",
        description: "Corns, warts, and skin tags, while often benign, can cause discomfort, self-consciousness, or irritation, especially in visible or high-friction areas."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, RF technology offers a safe, precise, and minimally invasive solution, reducing the risk of recurrence and promoting smooth, healthy skin."
      },
      {
        title: "Patient-Focused Care",
        description: "At our clinic, we combine these advanced treatments with a patient-focused approach to restore your confidence."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="rf-removal" />;
};

export default RFRemovalPage; 