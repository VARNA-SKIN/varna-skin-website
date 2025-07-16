import TreatmentTemplate from "@/components/TreatmentTemplate";

const PigmentationPage = () => {
  const treatmentData = {
    title: "Pigmentation Reduction",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted partner in achieving an even, radiant complexion. Led by the esteemed Dr. Anusha, our clinic specializes in advanced pigmentation treatments to address concerns like melasma, sunspots, and post-inflammatory hyperpigmentation. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions to help you regain confidence with clear, uniform skin.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist renowned for her expertise in pigmentation disorders, brings years of experience and a deep understanding of skin science. Her precise approach ensures effective, safe treatments tailored to your unique skin needs."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that pigmentation issues—whether caused by sun exposure, hormones, or acne—vary in type and severity. Our personalized treatment plans are meticulously crafted to address your specific concerns, ensuring a path to brighter, even-toned skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs innovative technologies, such as picosecond lasers and AI-driven skin analysis, to target pigmentation with precision, delivering optimal results with minimal discomfort and downtime."
      }
    ],
    treatments: [
      {
        title: "Picosecond Laser Therapy",
        description: "Our advanced picosecond lasers, such as the PicoSure, deliver ultra-short pulses to break down melanin deposits without damaging surrounding skin. This non-invasive treatment effectively fades melasma, sunspots, and freckles, promoting a clearer complexion with minimal sessions."
      },
      {
        title: "Chemical Peels",
        description: "Our specialized chemical peels, formulated with ingredients like glycolic acid, tranexamic acid, or kojic acid, exfoliate pigmented skin layers and inhibit melanin production. Tailored to your skin type, these peels reduce hyperpigmentation and enhance skin brightness."
      },
      {
        title: "Platelet-Rich Plasma (PRP) Therapy",
        description: "PRP therapy uses growth factors from your own blood to rejuvenate skin and reduce post-inflammatory hyperpigmentation, especially from acne. Combined with microneedling, it boosts collagen and evens skin tone for a radiant glow."
      },
      {
        title: "Topical Brightening Solutions",
        description: "We offer customized topical treatments, including serums with niacinamide, vitamin C, or hydroquinone, to lighten pigmentation and prevent recurrence. These science-backed solutions complement in-clinic treatments for long-term skin clarity."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, pigmentation type, and triggers to create a customized treatment plan aligned with your goals."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 15–60 minutes. Lasers and peels are non-invasive, while PRP with microneedling uses numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Pigmentation fading is visible within 1–4 weeks, with optimal results after 3–6 sessions, depending on the treatment and pigmentation severity. Continued improvement occurs with maintenance care."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or peeling for 1–5 days with peels or PRP, and little to no downtime with lasers. Detailed aftercare, including SPF 50+ use, ensures optimal healing and prevents recurrence."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Pigmentation issues, such as melasma, sunspots, or post-inflammatory hyperpigmentation, can affect confidence and skin appearance, often triggered by sun exposure, hormones, or acne."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements like picosecond lasers, tranexamic acid-based peels, and regenerative therapies like PRP offer precise, effective solutions to restore an even skin tone."
      },
      {
        title: "Comprehensive Care",
        description: "At our clinic, we combine these innovations with compassionate care to deliver clear, radiant skin tailored to your needs."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="pigmentation" />;
};

export default PigmentationPage;
