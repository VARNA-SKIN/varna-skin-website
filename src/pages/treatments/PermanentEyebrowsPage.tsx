import TreatmentTemplate from "@/components/TreatmentTemplate";

const PermanentEyebrowsPage = () => {
  const treatmentData = {
    title: "Permanent Eyebrows",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for enhancing your natural beauty with flawless, permanent eyebrows. Led by the esteemed Dr. Anusha, our clinic specializes in advanced permanent eyebrow techniques, including microblading, micropigmentation, and nano brows, to create perfectly shaped, natural-looking brows. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions for those seeking to redefine their brows and elevate their facial aesthetics.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in permanent eyebrow procedures. With extensive training in cosmetic dermatology and a keen eye for detail, she leads our team in delivering precise, artistically crafted results that enhance your unique features."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that every individual's brow shape, color preferences, and facial structure are unique. Our personalized permanent eyebrow plans are meticulously crafted to match your aesthetic goals, ensuring natural, long-lasting brows that complement your look."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses state-of-the-art tools and pigments for permanent eyebrow treatments. From high-precision microblading pens to advanced digital micropigmentation devices, our techniques ensure safety, comfort, and stunning results."
      }
    ],
    treatments: [
      {
        title: "Microblading",
        description: "Microblading is a semi-permanent technique that uses a handheld tool with fine needles to create hair-like strokes, mimicking natural brow hairs. Ideal for sparse or uneven brows, this treatment delivers defined, natural-looking results lasting 1–2 years with proper care."
      },
      {
        title: "Micropigmentation (Powder Brows)",
        description: "Micropigmentation, or powder brows, uses a digital device to deposit pigment in a soft, shaded effect, creating a fuller, makeup-like appearance. This technique is perfect for those seeking bold, long-lasting brows, with results lasting 2–3 years."
      },
      {
        title: "Nano Brows",
        description: "Nano brows combine microblading and micropigmentation using ultra-fine needles and digital precision for hyper-realistic, hair-like strokes. This 2025 innovation is ideal for all skin types, offering enhanced durability and a natural finish, lasting up to 2 years."
      },
      {
        title: "Touch-Up and Aftercare",
        description: "We provide tailored touch-up sessions to maintain your brows' vibrancy and shape, typically 6–12 weeks post-treatment and annually thereafter. Our specialized aftercare products, including healing balms and pigment-protecting serums, ensure optimal recovery and longevity."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your facial structure, skin type, and preferences to design a customized eyebrow plan, including shape and color selection."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, permanent eyebrow treatments take 1.5–2.5 hours. A topical numbing cream ensures comfort, and precise techniques create your desired brow style."
      },
      {
        title: "Results",
        description: "Immediate results show defined, natural-looking brows, with full pigment settling in 4–6 weeks post-treatment. Touch-ups enhance longevity, ensuring vibrant brows for 1–3 years, depending on the technique."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or swelling for 1–3 days and slight flaking during healing (7–10 days). Detailed aftercare, including avoiding water and sun exposure, ensures optimal pigment retention."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Sparse, uneven, or over-plucked brows can affect facial symmetry and confidence. Permanent eyebrow treatments like microblading, micropigmentation, and nano brows offer a low-maintenance solution to achieve perfectly shaped brows, saving time on daily makeup routines."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in pigment technology and digital tools ensure safer, more precise, and natural results for all skin tones."
      },
      {
        title: "Artistic Expertise",
        description: "At our clinic, we combine these innovations with artistic expertise to create brows that enhance your natural beauty."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="permanent-eyebrows" />;
};

export default PermanentEyebrowsPage; 