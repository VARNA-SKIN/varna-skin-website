import TreatmentTemplate from "@/components/TreatmentTemplate";

const SkinWhiteningPage = () => {
  const treatmentData = {
    title: "Skin Whitening",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving a luminous, even-toned complexion. Led by the esteemed Dr. Anusha, our clinic specializes in advanced skin brightening treatments to address dullness, uneven skin tone, and hyperpigmentation. With a commitment to cutting-edge technology and personalized care, we offer safe, effective solutions to enhance your natural radiance and boost your confidence.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist renowned for her expertise in skin rejuvenation, brings years of experience and a deep understanding of dermatological science. Her evidence-based approach ensures safe, tailored treatments that deliver glowing results."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns—such as dullness, sun-induced spots, or uneven tone—vary based on skin type, lifestyle, and environmental factors. Our personalized treatment plans are meticulously crafted to address your unique needs, ensuring a brighter, more uniform complexion."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art technologies, including Q-switched lasers, advanced chemical peels, and AI-driven skin analysis, to target pigmentation and enhance skin brightness with precision and minimal downtime."
      }
    ],
    treatments: [
      {
        title: "Q-Switched Nd:YAG Laser Therapy",
        description: "Our Q-switched Nd:YAG lasers, such as those used in the Hollywood Facial, deliver targeted energy to break down melanin deposits, reducing dark spots and evening skin tone. This non-invasive treatment promotes a radiant glow, suitable for all skin types, with visible results in just a few sessions."
      },
      {
        title: "Advanced Chemical Peels",
        description: "Our customized chemical peels, formulated with brightening agents like kojic acid, vitamin C, and tranexamic acid, exfoliate dull skin layers and inhibit melanin production. These peels address uneven tone and enhance luminosity, tailored to your skin's sensitivity."
      },
      {
        title: "Glutathione and Vitamin Infusions",
        description: "For holistic skin brightening, we offer glutathione and vitamin C infusions, which work from within to reduce oxidative stress and lighten hyperpigmentation. Administered under medical supervision, these infusions complement topical treatments for a radiant complexion."
      },
      {
        title: "Topical Brightening Regimens",
        description: "We provide science-backed topical treatments, including serums with niacinamide, arbutin, or retinoids, to maintain and enhance in-clinic results. These products reduce pigmentation, boost hydration, and protect against environmental damage for long-term skin clarity."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, tone concerns, and goals to create a customized brightening plan, ensuring safe and effective outcomes."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 15–60 minutes. Lasers and peels are non-invasive, while infusions are administered with minimal discomfort under medical supervision."
      },
      {
        title: "Results",
        description: "Skin brightening is visible within 1–4 weeks, with optimal radiance and even tone achieved after 3–6 sessions, depending on the treatment and concern severity. Maintenance care ensures lasting results."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or peeling for 1–5 days with peels or lasers, and no downtime with infusions. Detailed aftercare, including SPF 50+ use and gentle skincare, prevents pigmentation recurrence."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Uneven skin tone, dullness, or hyperpigmentation from sun exposure, acne, or hormonal changes can affect confidence and appearance."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in laser technology, brightening agents, and systemic therapies like glutathione infusions offer safe, effective ways to enhance skin radiance without altering your natural complexion."
      },
      {
        title: "Ethical Approach",
        description: "At our clinic, we prioritize ethical, evidence-based treatments to deliver a luminous, healthy glow, tailored to your unique skin profile."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="skin-whitening" />;
};

export default SkinWhiteningPage;
