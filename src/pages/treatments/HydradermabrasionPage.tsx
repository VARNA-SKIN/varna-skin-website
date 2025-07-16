import TreatmentTemplate from "@/components/TreatmentTemplate";

const HydradermabrasionPage = () => {
  const treatmentData = {
    title: "Hydradermabrasion",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for achieving a radiant, hydrated complexion. Led by the esteemed Dr. Anusha, our clinic specializes in advanced hydradermabrasion treatments, a non-invasive procedure to cleanse, exfoliate, and hydrate skin. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions for those seeking to address dullness, dehydration, fine lines, and uneven texture.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist renowned for her expertise in skin rejuvenation, brings years of experience and a deep understanding of advanced skincare techniques. Her meticulous approach ensures safe, effective hydradermabrasion treatments tailored to your skin's needs."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We recognize that skin concerns—such as clogged pores, dryness, or early aging signs—vary across individuals. Our personalized hydradermabrasion plans are carefully crafted to address your specific goals, delivering a refreshed, glowing complexion."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses state-of-the-art hydradermabrasion systems, such as the HydraFacial MD® and next-generation hydrofacial devices. These technologies combine vortex suction, exfoliation, and infusion for superior results with no downtime."
      }
    ],
    treatments: [
      {
        title: "Classic Hydradermabrasion",
        description: "This multi-step treatment cleanses, exfoliates, and extracts impurities using a patented vortex suction tip, while simultaneously infusing hydrating serums with hyaluronic acid and antioxidants. Ideal for all skin types, it delivers an instant glow and improves skin texture."
      },
      {
        title: "Deluxe Hydradermabrasion with Boosters",
        description: "Our deluxe treatment enhances the classic hydradermabrasion with targeted boosters, such as brightening agents (vitamin C, niacinamide) or anti-aging peptides. This addresses specific concerns like pigmentation, fine lines, or acne, amplifying your skin's radiance."
      },
      {
        title: "Hydradermabrasion with LED Therapy",
        description: "Combining hydradermabrasion with LED light therapy (red for anti-aging, blue for acne) accelerates skin healing and collagen production. This synergistic approach enhances results, reducing redness and promoting a smoother, more youthful complexion."
      },
      {
        title: "Post-Treatment Skincare",
        description: "We provide specialized post-treatment products, including hydrating moisturizers, antioxidant serums, and SPF 50+ sunscreens, to maintain your skin's glow and protect against environmental damage. Our aftercare guidance ensures long-lasting results."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your skin type, concerns, and goals to create a customized hydradermabrasion plan, selecting the ideal serums and boosters for your needs."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, hydradermabrasion takes 30–45 minutes. The procedure is comfortable, with a gentle suction sensation, and requires no anesthesia, making it a relaxing experience."
      },
      {
        title: "Results",
        description: "Immediate radiance and hydration are visible after one session, with smoother texture and reduced pore appearance. Optimal results, including improved tone and firmness, are achieved with 4–6 sessions, spaced 2–4 weeks apart."
      },
      {
        title: "Downtime",
        description: "None; your skin may appear slightly flushed for 1–2 hours, but you can resume normal activities immediately. Detailed aftercare, including gentle cleansing and sun protection, maintains your glowing results."
      }
    ],
    whyMatters: [
      {
        title: "Versatile Treatment",
        description: "Hydradermabrasion, also known as a hydrafacial, is a versatile, non-invasive treatment that addresses multiple skin concerns, including dullness, dehydration, clogged pores, and fine lines."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in vortex technology and bioengineered serums make hydradermabrasion safer and more effective, offering instant results for all skin types with no downtime."
      },
      {
        title: "Expert Care",
        description: "At our clinic, we combine these innovations with expert care to deliver a refreshed, luminous complexion, perfect for those seeking a quick, effective skin refresh."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="hydradermabrasion" />;
};

export default HydradermabrasionPage;
