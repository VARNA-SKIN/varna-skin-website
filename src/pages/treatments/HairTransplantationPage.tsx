import TreatmentTemplate from "@/components/TreatmentTemplate";

const HairTransplantationPage = () => {
  const treatmentData = {
    title: "Hair Transplantation",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your premier destination for restoring full, natural hair with advanced hair transplantation. Led by the esteemed Dr. Anusha, our clinic, recognized as a Center of Excellence, specializes in state-of-the-art hair transplant procedures to address hair loss and thinning. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions to help you regain confidence and a vibrant, youthful appearance.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and hair restoration specialist, brings unparalleled expertise in hair transplantation. With extensive training in advanced hair transplant techniques and a deep understanding of follicular science, she leads our team in delivering natural, long-lasting results."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that hair loss—whether due to androgenetic alopecia, stress, or medical conditions—varies in pattern and severity. Our personalized hair transplant plans are meticulously crafted to address your unique needs, ensuring optimal hair density and a natural hairline."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art technologies, such as robotic-assisted Follicular Unit Extraction (FUE) and Direct Hair Implantation (DHI). These minimally invasive methods ensure precision, minimal scarring, and faster recovery."
      }
    ],
    treatments: [
      {
        title: "Follicular Unit Extraction (FUE)",
        description: "FUE is a minimally invasive technique that extracts individual hair follicles from a donor area (typically the back of the scalp) and implants them into thinning or balding areas. Using robotic-assisted systems, this method ensures precise graft placement, natural results, and minimal downtime."
      },
      {
        title: "Direct Hair Implantation (DHI)",
        description: "DHI uses a specialized Choi implanter pen to extract and implant hair follicles in one step, offering enhanced control over angle and depth. This 2025 innovation is ideal for achieving dense, natural-looking hairlines with reduced recovery time."
      },
      {
        title: "Platelet-Rich Plasma (PRP) Enhanced Transplantation",
        description: "Combining hair transplantation with PRP therapy accelerates healing and boosts graft survival. PRP, rich in growth factors, is injected into the scalp post-transplant, promoting faster hair growth and improving overall results."
      },
      {
        title: "Post-Transplant Haircare",
        description: "We provide specialized post-transplant products, including medicated shampoos, serums, and supplements with biotin and minoxidil, to support graft health and promote robust hair growth. Our aftercare guidance ensures long-term success."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your hair loss pattern, scalp health, and goals to design a customized transplant plan, including donor area evaluation and graft estimation."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, hair transplantation takes 4–8 hours, depending on the number of grafts. Local anesthesia ensures comfort, and advanced techniques minimize discomfort."
      },
      {
        title: "Results",
        description: "New hair growth begins within 3–4 months, with significant density and natural results visible after 9–12 months. Full results are typically achieved within 12–18 months, with lifelong hair retention in most cases."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild swelling or redness for 3–7 days, with tiny scabs at graft sites resolving within 10 days. Detailed aftercare, including avoiding strenuous activity and sun exposure, supports optimal recovery."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Self-Esteem",
        description: "Hair loss can significantly impact self-esteem and quality of life, affecting both men and women. Causes include genetics, hormonal changes, or medical conditions, leading to thinning or baldness."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced techniques like robotic FUE and DHI offer natural, permanent solutions with high success rates and minimal scarring."
      },
      {
        title: "Center of Excellence",
        description: "At our clinic, we combine these cutting-edge methods with compassionate care to restore your hair and confidence, solidifying our reputation as a Center of Excellence."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="hair-transplantation" />;
};

export default HairTransplantationPage; 