import TreatmentTemplate from "@/components/TreatmentTemplate";

const PRPPage = () => {
  const treatmentData = {
    title: "PRP for Face and Hair",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for revitalizing your skin and hair with advanced regenerative treatments. Led by the esteemed Dr. Anusha, our clinic specializes in Platelet-Rich Plasma (PRP) therapy, a natural, cutting-edge solution for facial rejuvenation and hair restoration. With a commitment to innovative technology and personalized care, we offer transformative results for those seeking radiant skin and thicker, healthier hair.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings extensive expertise in PRP therapy. With years of experience in regenerative dermatology, she leads our team in delivering safe, effective treatments that harness your body's natural healing potential."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that skin concerns like fine lines, dullness, or acne scars, and hair issues like thinning or hair loss, vary from person to person. Our personalized PRP treatment plans are meticulously crafted to address your unique needs, ensuring optimal results for both face and hair."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging 2025 advancements, our clinic uses state-of-the-art centrifugation systems to prepare high-quality PRP from your own blood. This autologous therapy ensures safety, minimal side effects, and consistent results, delivering natural rejuvenation with no downtime."
      }
    ],
    treatments: [
      {
        title: "PRP Facial Rejuvenation (Vampire Facial)",
        description: "PRP facial therapy, often called the 'Vampire Facial,' involves injecting or microneedling PRP into the skin to stimulate collagen, improve texture, and reduce fine lines, acne scars, and pigmentation. Rich in growth factors, PRP promotes cell regeneration, delivering a radiant, youthful complexion."
      },
      {
        title: "PRP for Hair Restoration",
        description: "For hair loss, PRP therapy targets thinning areas by injecting growth-factor-rich plasma into the scalp. This stimulates dormant hair follicles, reduces hair fall, and promotes thicker, stronger hair growth, making it an effective solution for androgenetic alopecia and other forms of hair thinning."
      },
      {
        title: "PRP with Microneedling",
        description: "Combining PRP with microneedling enhances facial rejuvenation by allowing deeper penetration of growth factors. This synergistic treatment boosts collagen production, smooths scars, and improves skin elasticity, ideal for addressing aging signs or uneven texture."
      },
      {
        title: "Post-Treatment Skincare and Haircare",
        description: "We provide specialized post-treatment products, including soothing serums for the face and nourishing scalp solutions for hair, formulated with ingredients like hyaluronic acid and peptides. These support healing, enhance results, and maintain long-term skin and hair health."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin or hair concerns, medical history, and goals to design a customized PRP treatment plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, PRP therapy involves drawing 10–20 ml of your blood, processing it in a centrifuge to isolate PRP, and injecting or applying it to the target area. Sessions last 30–60 minutes, with numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Facial PRP shows improved glow and texture within 2–4 weeks, with optimal results after 3–4 sessions. Hair PRP reduces hair fall and increases density after 4–6 sessions, spaced 4–6 weeks apart. Results continue to improve over months."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or swelling for 1–2 days on the face, or slight scalp tenderness for hair treatments. Detailed aftercare, including avoiding sun exposure and harsh products, ensures optimal recovery."
      }
    ],
    whyMatters: [
      {
        title: "Natural Regenerative Therapy",
        description: "Platelet-Rich Plasma (PRP) therapy uses your body's own growth factors to stimulate tissue repair, making it a natural, safe alternative to synthetic treatments."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced PRP preparation techniques ensure higher platelet concentrations, enhancing efficacy for skin rejuvenation and hair restoration."
      },
      {
        title: "Comprehensive Benefits",
        description: "Ideal for addressing fine lines, acne scars, dullness, or hair thinning, PRP offers long-lasting results with minimal risks. At our clinic, we combine this regenerative therapy with personalized care to help you achieve vibrant skin and fuller hair."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="prp-treatment" />;
};

export default PRPPage; 