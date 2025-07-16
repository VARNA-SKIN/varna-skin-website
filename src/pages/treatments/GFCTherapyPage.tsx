import TreatmentTemplate from "@/components/TreatmentTemplate";

const GFCTherapyPage = () => {
  const treatmentData = {
    title: "Growth Factor Concentrate Therapy",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for advanced skin rejuvenation and hair restoration. Led by the esteemed Dr. Anusha, our clinic specializes in Growth Factor Concentrate (GFC) therapy, a cutting-edge treatment harnessing your body's natural growth factors to address hair loss, acne scars, wrinkles, and skin dullness. With a commitment to innovative technology and personalized care, we offer transformative results to help you achieve radiant skin and healthier hair.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings extensive expertise in GFC therapy. With years of experience and a deep understanding of regenerative dermatology, she leads our team in delivering safe, effective, and patient-centered treatments."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that concerns like hair thinning, acne scars, or facial aging vary from person to person. Our personalized GFC treatment plans are meticulously crafted to address your unique needs, ensuring optimal outcomes for skin rejuvenation or hair restoration."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging 2025 advancements, our clinic uses state-of-the-art GFC preparation techniques, such as the Wockhardt GFC kit, to extract high concentrations of growth factors from your own blood. This acellular, autologous therapy ensures safety, consistency, and minimal downtime."
      }
    ],
    treatments: [
      {
        title: "GFC for Skin Rejuvenation",
        description: "GFC therapy delivers high concentrations of growth factors (e.g., PDGF, VEGF, EGF, IGF-1) extracted from your blood to stimulate collagen production, improve skin texture, and reduce wrinkles, melasma, and acne scars. Administered via microinjections, this treatment promotes a radiant, youthful complexion with no risk of allergic reactions."
      },
      {
        title: "GFC for Hair Restoration",
        description: "For hair loss, GFC therapy targets dormant hair follicles to reduce hair fall, increase thickness, and promote regrowth. Growth factors are injected into the scalp, stimulating blood flow and follicle health, making it an effective solution for androgenetic alopecia in both men and women."
      },
      {
        title: "GFC with Microneedling",
        description: "Combining GFC with microneedling enhances penetration of growth factors into the skin, amplifying results for acne scars, fine lines, and stretch marks. This synergistic approach boosts collagen and elastin production, delivering smoother, firmer skin."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment serums and creams with ingredients like hyaluronic acid and antioxidants to enhance healing, reduce inflammation, and maintain long-lasting results for both skin and hair treatments."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin or hair concerns, medical history, and goals to design a tailored GFC treatment plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, GFC therapy involves drawing 15–16 ml of your blood, processing it in a centrifuge for 10 minutes to isolate growth factors, and injecting the concentrate into the target area. Sessions last 40–60 minutes, with minimal discomfort using numbing cream."
      },
      {
        title: "Results",
        description: "Skin rejuvenation shows improved texture and radiance within 2–4 weeks, with optimal results after 3–4 sessions. Hair restoration reduces hair fall and increases density after 3–6 sessions, spaced 4–6 weeks apart."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness, swelling, or bruising at injection sites for 1–3 days, resolving quickly. Detailed aftercare, including avoiding sun exposure and strenuous exercise for 3–4 days, ensures optimal recovery."
      }
    ],
    whyMatters: [
      {
        title: "Advanced Regenerative Therapy",
        description: "GFC therapy, an advanced form of platelet-rich plasma (PRP), uses concentrated growth factors from your blood to stimulate tissue repair and regeneration. Unlike PRP, GFC is acellular, reducing inflammation and delivering consistent, high-potency growth factors for superior results."
      },
      {
        title: "Leading Non-Surgical Solution",
        description: "In 2025, GFC is a leading non-surgical solution for hair loss, acne scars, wrinkles, and melasma, offering safe, natural rejuvenation with minimal side effects."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine this innovative therapy with personalized care to help you achieve vibrant skin and thicker hair."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="gfc-therapy" />;
};

export default GFCTherapyPage; 