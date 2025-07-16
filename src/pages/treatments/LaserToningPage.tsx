import TreatmentTemplate from "@/components/TreatmentTemplate";

const LaserToningPage = () => {
  const treatmentData = {
    title: "Laser Toning (Hollywood Facial)",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving radiant, flawless skin. Led by the esteemed Dr. Anusha, our clinic specializes in laser toning, popularly known as the Hollywood Facial, a transformative treatment for vibrant, even-toned skin. With a commitment to cutting-edge technology and personalized care, we offer a rejuvenating solution for those seeking to address pigmentation, dullness, and uneven skin texture.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings exceptional expertise in laser toning treatments. With years of experience and a deep understanding of advanced dermatological laser technology, she leads our team in delivering precise, patient-centered care."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns like hyperpigmentation, melasma, or dullness vary from person to person. Our personalized treatment plans are meticulously crafted to address your unique needs, ensuring a path to brighter, smoother, and more youthful skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in laser technology, our clinic uses state-of-the-art Q-switched Nd:YAG lasers for laser toning in 2025. This non-invasive Hollywood Facial is designed for minimal discomfort and downtime, delivering a radiant glow with every session."
      }
    ],
    treatments: [
      {
        title: "Q-Switched Nd:YAG Laser Toning",
        description: "The Hollywood Facial uses Q-switched Nd:YAG lasers to target pigmentation, reduce fine lines, and improve skin texture. By delivering low-energy pulses, this treatment breaks down melanin deposits, stimulates collagen production, and promotes an even complexion, leaving your skin glowing and refreshed."
      },
      {
        title: "Enhanced Laser Toning with Carbon Peel",
        description: "For amplified results, we offer laser toning combined with a carbon peel (similar to our Carbon Toning treatment). A medical-grade carbon layer enhances laser absorption, deeply exfoliating the skin and minimizing pores for a polished, celebrity-like glow."
      },
      {
        title: "Combination with Brightening Serums",
        description: "To maximize radiance, we pair laser toning with specialized serums containing ingredients like vitamin C, niacinamide, or tranexamic acid. These serums penetrate deeper post-treatment, boosting hydration and reducing pigmentation for long-lasting luminosity."
      },
      {
        title: "Maintenance Treatments",
        description: "For sustained results, we offer tailored maintenance plans with periodic laser toning sessions. These treatments help maintain even skin tone, reduce recurring pigmentation, and keep your skin vibrant, especially for concerns like melasma or sunspots."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, concerns, and goals to create a customized laser toning plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, the Hollywood Facial takes 20–30 minutes. The process is comfortable, with a mild tingling sensation and no need for anesthesia."
      },
      {
        title: "Results",
        description: "Immediate brightness and smoother texture are visible after one session, with optimal results after 4–6 sessions, spaced 2–4 weeks apart. Improvements in pigmentation, fine lines, and overall radiance continue over time."
      },
      {
        title: "Downtime",
        description: "Minimal to none; expect slight redness for a few hours, with most patients resuming normal activities immediately. Detailed aftercare instructions ensure lasting results."
      }
    ],
    whyMatters: [
      {
        title: "Celebrity-Favored Treatment",
        description: "Laser toning, or the Hollywood Facial, is a non-invasive, celebrity-favored treatment ideal for addressing hyperpigmentation, melasma, enlarged pores, and dullness."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in Q-switched laser technology make it safer and more effective for all skin types, offering a quick, lunchtime procedure with instant radiance."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine this innovative treatment with personalized care to help you achieve a flawless, red-carpet-ready complexion."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="laser-toning" />;
};

export default LaserToningPage; 