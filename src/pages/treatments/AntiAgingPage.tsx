import TreatmentTemplate from "@/components/TreatmentTemplate";

const AntiAgingPage = () => {
  const treatmentData = {
    title: "Anti-Aging ",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your premier destination for reclaiming youthful, radiant skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced anti-aging treatments designed to reduce wrinkles, restore firmness, and enhance your natural glow. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions for those seeking to combat the signs of aging and embrace timeless beauty.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in anti-aging treatments. With years of experience and a deep understanding of regenerative dermatology, she leads our team in delivering safe, effective, and natural-looking results."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that aging affects each individual differently, with concerns ranging from fine lines to volume loss or skin laxity. Our personalized treatment plans are meticulously crafted to address your unique needs, ensuring a rejuvenated appearance tailored to your goals."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art technologies, including picosecond lasers, radiofrequency devices, and bioengineered injectables, to deliver superior anti-aging results with minimal discomfort and downtime."
      }
    ],
    treatments: [
      {
        title: "Botox and Neuromodulators",
        description: "Botox and other neuromodulators (e.g., Dysport) relax facial muscles to smooth dynamic wrinkles, such as crow's feet, forehead lines, and frown lines. This quick, minimally invasive treatment delivers a refreshed, natural look, with results lasting 3–6 months, ideal for early aging signs."
      },
      {
        title: "Dermal Fillers",
        description: "Hyaluronic acid-based fillers, such as Juvederm and Restylane, restore volume, smooth deep wrinkles, and enhance facial contours like cheeks and lips. These FDA-approved injectables provide immediate results, lasting 6–18 months, with advanced bioengineered formulas in 2025 ensuring longer-lasting, natural effects."
      },
      {
        title: "Microneedling Radiofrequency (MNRF)",
        description: "MNRF combines microneedling with radiofrequency energy to stimulate collagen and elastin production, tightening skin and reducing fine lines. This non-surgical treatment, using devices like Secret™ RF, is effective for skin laxity, wrinkles, and texture improvement, with minimal downtime."
      },
      {
        title: "Laser Skin Rejuvenation",
        description: "Our fractional CO2 and Nd:YAG lasers, including the Aerolase Neo Elite®, target fine lines, sun damage, and uneven texture by promoting collagen remodeling. These non-ablative treatments enhance skin firmness and radiance, suitable for all skin types, with results improving over 3–6 sessions."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin, discuss your aesthetic goals, and design a customized anti-aging plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 10–60 minutes. Injectables like Botox and fillers are quick, while MNRF and laser sessions may use numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Botox and fillers show results within days, lasting 3–18 months. Laser and MNRF treatments yield gradual improvements over 2–6 weeks, with optimal results after 3–6 sessions, depending on treatment goals."
      },
      {
        title: "Downtime",
        description: "Minimal; expect slight redness or swelling for 1–3 days with lasers or MNRF, and possible bruising with injectables. Detailed aftercare, including SPF 30+ use, ensures optimal healing and results."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Aging skin, marked by wrinkles, volume loss, and reduced elasticity, can affect confidence and self-esteem."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in non-invasive treatments, such as AI-guided laser protocols and next-generation fillers, make anti-aging care more effective and accessible."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine these innovations with a patient-centered approach to deliver natural, long-lasting rejuvenation, helping you look and feel your best at any age."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="anti-aging" />;
};

export default AntiAgingPage; 