import TreatmentTemplate from "@/components/TreatmentTemplate";

const LaserHairRemovalPage = () => {
  const treatmentData = {
    title: "Laser Hair Removal",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for smooth, hair-free skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced laser hair removal treatments, offering a safe, effective solution for long-lasting hair reduction. With a commitment to cutting-edge technology and personalized care, we help you achieve effortless confidence by eliminating the need for constant shaving or waxing.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Varna, a distinguished dermatologist renowned for expertise in laser hair removal, brings years of experience and a deep understanding of skin and hair science. Her precise, client-centered approach ensures optimal outcomes tailored to your unique needs."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that hair growth patterns, skin types, and hair removal goals vary from person to person. Our personalized laser hair removal plans are meticulously crafted to address your specific concerns, ensuring effective results across areas like the face, legs, arms, or bikini line."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses state-of-the-art laser systems, such as the diode laser and Nd:YAG laser, optimized for all skin types. These technologies deliver precise, comfortable hair removal with minimal sessions and downtime."
      }
    ],
    treatments: [
      {
        title: "Diode Laser Hair Removal",
        description: "Our advanced diode laser targets hair follicles with high precision, effectively reducing hair growth in areas like the legs, underarms, and bikini line. Safe for light to medium skin tones, it offers long-lasting results with minimal discomfort, enhanced by integrated cooling systems."
      },
      {
        title: "Nd:YAG Laser Hair Removal",
        description: "Ideal for darker skin tones, the Nd:YAG laser penetrates deeper to target coarse hair while minimizing skin irritation. This 2025 technology ensures safe, effective hair reduction for a wider complexion range, perfect for areas like the back or chest."
      },
      {
        title: "Combination Laser Therapy",
        description: "For clients with mixed hair types or skin tones, we combine diode and Nd:YAG lasers to optimize results. This tailored approach ensures comprehensive hair removal across multiple areas, delivering smooth, consistent outcomes in fewer sessions."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment products, including soothing aloe vera-based gels and SPF 50+ sunscreens, to calm the skin and protect against irritation. Our aftercare guidance ensures lasting smoothness and skin health."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Varna, who will assess your skin type, hair characteristics, and goals to create a customized laser hair removal plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, sessions take 10–60 minutes, depending on the treatment area. A cooling device or gel ensures comfort, with a mild snapping sensation during laser application."
      },
      {
        title: "Results",
        description: "Hair reduction is visible after 1–2 sessions, with 6–8 sessions, spaced 4–8 weeks apart, typically required for optimal, long-lasting results. Up to 80–90% hair reduction is achievable, with occasional maintenance sessions."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or sensitivity for 1–2 days. Detailed aftercare, including avoiding sun exposure and hot showers, supports skin recovery and maximizes results."
      }
    ],
    whyMatters: [
      {
        title: "Long-term Solution",
        description: "Unwanted hair can be a persistent inconvenience, requiring time-consuming maintenance through shaving, waxing, or threading. Laser hair removal offers a long-term solution by targeting hair follicles to reduce growth, providing smooth skin with minimal effort."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in laser technology, such as adaptive pulse control and broader skin-type compatibility, make treatments safer, faster, and more effective."
      },
      {
        title: "Expert Care",
        description: "At our clinic, we combine these innovations with expert care to deliver a comfortable, confidence-boosting experience."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="laser-hair-removal" />;
};

export default LaserHairRemovalPage;
