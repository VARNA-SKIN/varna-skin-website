import TreatmentTemplate from "@/components/TreatmentTemplate";

const WrinklesPage = () => {
  const treatmentData = {
    title: "Wrinkles Reduction",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving youthful, radiant skin. Led by the esteemed Dr. Anusha, our clinic specializes in advanced wrinkle treatments to smooth fine lines and restore skin vitality. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions for those seeking to reduce the signs of aging and regain confidence in their appearance.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings unparalleled expertise in wrinkle treatments. With years of experience and a deep understanding of dermatological science, she leads our team in delivering precise, patient-centered care to achieve natural, youthful results."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that wrinkles—whether fine lines, deep folds, or dynamic creases—vary based on age, skin type, and lifestyle. Our personalized treatment plans are meticulously crafted to address your unique concerns, ensuring a path to smoother, firmer skin."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art technologies, such as fractional lasers, radiofrequency devices, and injectables, to deliver effective wrinkle reduction with minimal discomfort and downtime."
      }
    ],
    treatments: [
      {
        title: "Botox Injections",
        description: "Botox, a purified form of botulinum toxin, temporarily relaxes facial muscles to smooth dynamic wrinkles, such as crow's feet, forehead lines, and frown lines. This quick, minimally invasive treatment delivers natural-looking results, ideal for early signs of aging."
      },
      {
        title: "Dermal Fillers",
        description: "Hyaluronic acid-based fillers, such as Juvederm and Restylane, restore volume and smooth deeper wrinkles, including nasolabial folds and marionette lines. These injectables enhance facial contours, providing immediate, long-lasting rejuvenation for up to 18 months."
      },
      {
        title: "Fractional Laser Resurfacing",
        description: "Our fractional CO2 and Nd:YAG lasers, including the Aerolase Neo Elite®, stimulate collagen production to reduce fine lines and improve skin texture. This non-ablative treatment targets wrinkles while promoting overall skin renewal, suitable for all skin types."
      },
      {
        title: "Microneedling Radiofrequency (MNRF)",
        description: "MNRF combines microneedling with radiofrequency energy to tighten skin and reduce wrinkles. By stimulating collagen and elastin, this treatment smooths fine lines and improves skin firmness, offering a non-surgical solution with minimal downtime."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin, discuss your aesthetic goals, and design a customized wrinkle treatment plan."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, treatments range from 10–60 minutes, depending on the method. Botox and fillers are quick, while laser and MNRF sessions involve numbing cream for comfort."
      },
      {
        title: "Results",
        description: "Botox and fillers show results within days, lasting 3–18 months. Laser and MNRF treatments yield gradual improvements over 2–6 weeks, with optimal results after 3–6 sessions, depending on wrinkle severity."
      },
      {
        title: "Downtime",
        description: "Minimal; expect slight redness or swelling for 1–3 days with lasers or MNRF, and possible bruising with injectables. Detailed aftercare ensures optimal healing and results."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Wrinkles, caused by aging, sun exposure, and repetitive facial movements, can impact confidence and self-esteem."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in non-invasive and minimally invasive treatments, such as picosecond lasers and bioengineered fillers, make wrinkle reduction safer and more effective."
      },
      {
        title: "Personalized Care",
        description: "At our clinic, we combine these cutting-edge solutions with personalized care to deliver natural, youthful results, helping you look and feel your best."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="wrinkles-treatment" />;
};

export default WrinklesPage; 