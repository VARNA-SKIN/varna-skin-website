import TreatmentTemplate from "@/components/TreatmentTemplate";

const CarbonToningPage = () => {
  const treatmentData = {
    title: "Carbon Toning",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving radiant, rejuvenated skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced carbon toning, also known as the carbon laser peel, a revolutionary treatment for enhancing skin texture and glow. With a commitment to cutting-edge technology and personalized care, we offer transformative results for those seeking to address uneven skin tone, enlarged pores, and dullness.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings exceptional expertise in carbon toning treatments. With years of experience and a deep understanding of advanced dermatological techniques, she leads our team in delivering precise, patient-centered care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that every individual's skin concerns—whether dullness, pigmentation, or enlarged pores—are unique. Our personalized treatment plans are meticulously crafted to address your specific needs, ensuring a path to brighter, smoother skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in laser technology, our clinic offers carbon toning with state-of-the-art Q-switched Nd:YAG lasers. This non-invasive treatment is designed for minimal discomfort and downtime, providing effective results in 2025's dermatological landscape."
      }
    ],
    treatments: [
      {
        title: "Carbon Laser Peel",
        description: "Carbon toning, often called the 'Hollywood Peel,' involves applying a thin layer of medical-grade carbon to the skin, followed by a Q-switched Nd:YAG laser treatment. The laser targets the carbon particles, exfoliating the skin, unclogging pores, and stimulating collagen production. This treatment addresses uneven tone, fine lines, and acne scars, leaving skin glowing and refreshed."
      },
      {
        title: "Combination with Topical Serums",
        description: "To enhance results, we combine carbon toning with specialized serums containing ingredients like vitamin C, hyaluronic acid, or peptides. These serums penetrate deeper post-treatment, boosting hydration and radiance for long-lasting effects."
      },
      {
        title: "Maintenance Treatments",
        description: "For sustained results, we offer tailored maintenance plans with periodic carbon toning sessions. These treatments help maintain smooth texture, minimize pores, and prevent pigmentation, ensuring your skin stays vibrant over time."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide customized post-treatment skincare products to support healing and enhance results. Formulated with soothing and brightening ingredients, these products promote skin recovery and maintain the glow achieved through carbon toning."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, concerns, and goals to create a tailored carbon toning plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, the carbon laser peel takes 20–30 minutes. The process is comfortable, with a gentle warming sensation and no need for anesthesia."
      },
      {
        title: "Results",
        description: "Immediate glow and smoother texture are visible after one session, with optimal results after 3–6 sessions, spaced 2–4 weeks apart. Improvements in pigmentation, pores, and fine lines continue over time."
      },
      {
        title: "Downtime",
        description: "Minimal to none; expect mild redness for a few hours, with most patients resuming normal activities immediately. Detailed aftercare instructions ensure lasting results."
      }
    ],
    whyMatters: [
      {
        title: "Versatile Treatment",
        description: "Carbon toning is a versatile, non-invasive treatment ideal for addressing dullness, enlarged pores, mild acne scars, and uneven skin tone."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in Q-switched laser technology make it safer and more effective for all skin types, offering a quick, lunchtime procedure with instant results."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine this innovative treatment with personalized care to help you achieve a radiant, youthful complexion."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="carbon-toning" />;
};

export default CarbonToningPage; 