import TreatmentTemplate from "@/components/TreatmentTemplate";

const LaserTattooRemovalPage = () => {
  const treatmentData = {
    title: "Laser Tattoo Removal",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for safe and effective tattoo removal. Led by the esteemed Dr. Anusha, our clinic specializes in advanced laser tattoo removal, offering a transformative solution for those seeking to erase unwanted tattoos. With a commitment to cutting-edge technology and personalized care, we provide hope and confidence to patients looking to reclaim their skin's natural appearance.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings extensive expertise in laser tattoo removal. With years of experience and a deep understanding of dermatological laser technology, she leads our team in delivering precise, patient-centered care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that every tattoo is unique—varying in size, color, depth, and age. Our personalized treatment plans are meticulously crafted to address your specific tattoo and skin type, ensuring optimal results and minimal discomfort."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in laser technology, our clinic uses state-of-the-art Q-switched Nd:YAG and picosecond lasers in 2025. These advanced systems target tattoo ink with precision, breaking it down for natural elimination while preserving surrounding skin."
      }
    ],
    treatments: [
      {
        title: "Q-Switched Nd:YAG Laser",
        description: "Our Q-switched Nd:YAG laser is a gold standard for tattoo removal, effectively targeting a wide range of ink colors, including black, blue, and red. This laser delivers high-energy pulses to fragment ink particles, allowing your body to clear them naturally, with minimal risk of scarring."
      },
      {
        title: "Picosecond Laser Technology",
        description: "For stubborn or multicolored tattoos, our picosecond lasers (e.g., PicoSure) offer ultra-fast pulses to break down ink more efficiently than traditional lasers. This 2025 technology reduces the number of sessions needed, especially for vibrant colors like green and yellow, ensuring faster results."
      },
      {
        title: "Combination Laser Therapy",
        description: "For complex tattoos, we combine Q-switched and picosecond lasers to maximize ink clearance across multiple colors and depths. This tailored approach ensures comprehensive removal while minimizing sessions and optimizing skin recovery."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment creams and serums to promote healing and soothe the skin. Formulated with ingredients like aloe vera, vitamin E, and peptides, these products support rapid recovery and maintain skin health after laser sessions."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your tattoo, skin type, and goals to create a customized removal plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, laser tattoo removal sessions take 10–30 minutes, depending on tattoo size. Local anesthesia or cooling devices ensure comfort during the procedure."
      },
      {
        title: "Results",
        description: "Fading begins after the first session, with significant results visible after 4–10 sessions, spaced 6–8 weeks apart, depending on tattoo complexity. Complete removal or significant fading is achievable for most tattoos."
      },
      {
        title: "Downtime",
        description: "Expect mild redness, swelling, or blistering for 3–7 days, with detailed aftercare instructions to ensure proper healing and minimal scarring."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Unwanted tattoos can impact confidence, whether due to changing personal tastes, professional needs, or outdated designs."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced laser technologies like picosecond lasers make tattoo removal safer, faster, and more effective for all skin types, minimizing risks like scarring or pigment changes."
      },
      {
        title: "Compassionate Care",
        description: "At our clinic, we combine these innovations with compassionate care to help you achieve clear, confident skin."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="laser-tattoo-removal" />;
};

export default LaserTattooRemovalPage; 