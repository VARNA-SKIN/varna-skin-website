import TreatmentTemplate from "@/components/TreatmentTemplate";

const ChemicalPeelPage = () => {
  const treatmentData = {
    title: "Chemical Peel",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving smooth, radiant skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced chemical peel treatments to address acne, pigmentation, fine lines, and uneven texture. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions to help you uncover a revitalized, youthful complexion.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist renowned for her expertise in chemical peel applications, brings years of experience and a deep understanding of skin science. Her precise approach ensures safe, effective treatments tailored to your skin's unique needs."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns—whether acne, hyperpigmentation, or signs of aging—vary in type and severity. Our personalized chemical peel plans are meticulously crafted to address your specific goals, ensuring optimal results with minimal downtime."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses advanced chemical peel formulations and AI-driven skin analysis to deliver targeted exfoliation and rejuvenation. These innovative approaches ensure precision and safety for all skin types."
      }
    ],
    treatments: [
      {
        title: "Superficial Peels",
        description: "Superficial peels, using gentle acids like salicylic or lactic acid, exfoliate the outer skin layer to treat mild acne, dullness, and uneven tone. These \"lunchtime peels\" are ideal for beginners, offering a refreshed glow with no downtime."
      },
      {
        title: "Medium-Depth Peels",
        description: "Medium-depth peels, formulated with trichloroacetic acid (TCA) or glycolic acid, penetrate deeper to address moderate pigmentation, acne scars, and fine lines. These peels promote collagen production, delivering smoother, brighter skin with minimal recovery."
      },
      {
        title: "Combination Peels with Brightening Agents",
        description: "Our advanced combination peels incorporate brightening agents like kojic acid, tranexamic acid, or vitamin C to target stubborn pigmentation, such as melasma or sunspots. These customized peels enhance radiance and even skin tone for lasting results."
      },
      {
        title: "Post-Peel Skincare",
        description: "We provide specialized post-peel products, including soothing serums, hydrating creams, and SPF 50+ sunscreens, to support healing and protect your skin. These science-backed solutions minimize irritation and maintain your radiant results."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, concerns, and goals to create a customized chemical peel plan, selecting the appropriate peel strength for your needs."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, chemical peel treatments take 15–30 minutes. The peel is applied evenly, with a mild tingling sensation, and neutralized as needed for comfort."
      },
      {
        title: "Results",
        description: "Superficial peels show immediate brightness, with optimal results after 4–6 sessions. Medium-depth peels reveal smoother, clearer skin within 7–14 days, with continued improvement over 3–4 sessions, spaced 4–6 weeks apart."
      },
      {
        title: "Downtime",
        description: "Minimal; superficial peels have no downtime, while medium-depth peels may cause redness or peeling for 3–7 days. Detailed aftercare, including avoiding sun exposure and using gentle products, ensures optimal healing."
      }
    ],
    whyMatters: [
      {
        title: "Versatile Solution",
        description: "Chemical peels are a versatile, non-invasive solution for addressing a range of skin concerns, including acne, pigmentation, fine lines, and uneven texture."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in peel formulations and delivery systems, such as encapsulated acids and AI-guided customization, make treatments safer and more effective for all skin types."
      },
      {
        title: "Expert Care",
        description: "At our clinic, we combine these innovations with expert care to deliver a radiant, rejuvenated complexion, tailored to your unique skin profile."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="chemical-peel" />;
};

export default ChemicalPeelPage;
