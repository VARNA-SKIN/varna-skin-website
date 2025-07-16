import TreatmentTemplate from "@/components/TreatmentTemplate";

const SkinRejuvenationPage = () => {
  const treatmentData = {
    title: "Skin Rejuvenation",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your premier destination for revitalizing your skin's natural radiance. Led by the esteemed Dr. Anusha, our clinic specializes in advanced skin rejuvenation treatments to address dullness, fine lines, uneven texture, and other signs of aging or environmental damage. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions to help you achieve a vibrant, youthful complexion.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in skin rejuvenation. With years of experience and a deep understanding of regenerative dermatology, she leads our team in delivering safe, effective treatments that restore your skin's vitality."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns—such as dryness, pigmentation, or loss of elasticity—vary based on age, skin type, and lifestyle. Our personalized rejuvenation plans are meticulously crafted to address your unique needs, ensuring a refreshed, glowing appearance."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art technologies, including fractional lasers, radiofrequency devices, and AI-driven skin analysis, to deliver targeted rejuvenation with minimal discomfort and downtime."
      }
    ],
    treatments: [
      {
        title: "Fractional Laser Resurfacing",
        description: "Our fractional CO2 and Nd:YAG lasers, such as the Aerolase Neo Elite®, stimulate collagen production to smooth fine lines, improve texture, and reduce pigmentation. This non-ablative treatment rejuvenates skin with minimal downtime, suitable for all skin types."
      },
      {
        title: "Hydradermabrasion (HydraFacial)",
        description: "Hydradermabrasion uses vortex suction to cleanse, exfoliate, and infuse hydrating serums with hyaluronic acid and antioxidants. This non-invasive treatment instantly revitalizes dull, dehydrated skin, enhancing radiance and smoothness with no downtime."
      },
      {
        title: "Microneedling Radiofrequency (MNRF)",
        description: "MNRF combines microneedling with radiofrequency energy to tighten skin, reduce fine lines, and improve texture. Using advanced devices like Secret™ RF, this treatment boosts collagen and elastin, delivering a youthful, firm complexion."
      },
      {
        title: "Platelet-Rich Plasma (PRP) Therapy",
        description: "PRP therapy, often called the \"Vampire Facial,\" uses growth factors from your blood to stimulate cell regeneration and collagen production. Combined with microneedling, it rejuvenates skin, reduces fine lines, and enhances overall glow."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin concerns, type, and goals to create a customized rejuvenation plan tailored to your needs."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 15–60 minutes. Hydradermabrasion is non-invasive, while MNRF, PRP, and lasers may use numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Immediate glow is visible with hydradermabrasion, while lasers, MNRF, and PRP show progressive improvements over 2–6 weeks. Optimal results, including smoother, firmer skin, are achieved after 3–6 sessions, spaced 2–6 weeks apart."
      },
      {
        title: "Downtime",
        description: "Minimal; hydradermabrasion has no downtime, while lasers and MNRF may cause redness for 1–3 days, and PRP may involve mild swelling. Detailed aftercare, including SPF 50+ use, ensures lasting results."
      }
    ],
    whyMatters: [
      {
        title: "Comprehensive Solution",
        description: "Skin rejuvenation addresses the visible effects of aging, sun exposure, and environmental stress, such as dullness, fine lines, and uneven texture, which can impact confidence."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in laser technology, regenerative therapies like PRP, and non-invasive treatments like hydradermabrasion offer safe, effective solutions to restore skin vitality."
      },
      {
        title: "Expert Care",
        description: "At our clinic, we combine these innovations with personalized care to deliver a radiant, youthful complexion that enhances your natural beauty."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="skin-rejuvenation" />;
};

export default SkinRejuvenationPage;
