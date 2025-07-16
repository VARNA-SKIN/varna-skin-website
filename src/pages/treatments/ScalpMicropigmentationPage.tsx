import TreatmentTemplate from "@/components/TreatmentTemplate";

const ScalpMicropigmentationPage = () => {
  const treatmentData = {
    title: "Scalp Micropigmentation",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your premier destination for achieving a fuller, natural-looking head of hair without surgery. Led by the esteemed Dr. Anusha, our clinic specializes in scalp micropigmentation (SMP), an advanced, non-invasive technique to create the appearance of thicker hair or a shaved-head look. With a commitment to cutting-edge technology and personalized care, we offer transformative solutions for those seeking to address hair loss, thinning, or scalp scars with confidence.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings exceptional expertise in scalp micropigmentation. With extensive training in cosmetic dermatology and a keen eye for precision, she leads our team in delivering natural, seamless results that enhance your appearance."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that hair loss—whether due to androgenetic alopecia, alopecia areata, or scarring—varies in pattern and impact. Our personalized SMP plans are meticulously crafted to match your skin tone, hair color, and aesthetic goals, ensuring a realistic, customized outcome."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic uses state-of-the-art SMP devices and high-quality, medical-grade pigments. These advanced tools ensure precise application, long-lasting results, and minimal discomfort, creating a natural, undetectable finish."
      }
    ],
    treatments: [
      {
        title: "Density Enhancement SMP",
        description: "This technique adds the appearance of thicker, fuller hair by depositing tiny pigment dots between existing hair follicles. Ideal for early hair thinning or receding hairlines, density enhancement SMP creates a natural, voluminous look without surgery."
      },
      {
        title: "Shaved-Head SMP",
        description: "For those preferring a buzz-cut or shaved-head style, shaved-head SMP replicates the look of closely cropped hair across balding areas. Using precise pigment placement, this treatment delivers a clean, uniform appearance, perfect for complete hair loss or alopecia."
      },
      {
        title: "Scar Camouflage SMP",
        description: "SMP effectively conceals scalp scars from injuries, surgeries, or prior hair transplants (e.g., FUT strip scars). By matching pigment to your skin tone, we blend scars seamlessly with surrounding hair or skin, restoring a uniform scalp appearance."
      },
      {
        title: "Post-Treatment Care",
        description: "We provide specialized aftercare products, including soothing balms and pigment-protecting serums, to promote healing and maintain color vibrancy. Our detailed aftercare guidance, such as avoiding sun exposure and sweating for 4–7 days, ensures long-lasting SMP results."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your scalp, hair loss pattern, and goals to design a customized SMP plan, including pigment selection and treatment scope."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, SMP sessions take 2–4 hours per session, typically requiring 2–4 sessions for complete results. A topical numbing agent ensures comfort, and precise techniques create a natural look."
      },
      {
        title: "Results",
        description: "Immediate results show a fuller, defined scalp appearance, with final pigment settling within 7–10 days. Optimal outcomes are achieved after all sessions, with results lasting 4–6 years with occasional touch-ups."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild redness or tenderness for 1–3 days. Healing is quick, with no scabbing or significant discomfort. Detailed aftercare ensures pigment retention and scalp health."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Hair loss or visible scalp scars can impact confidence and self-esteem, affecting both men and women. Scalp micropigmentation offers a non-surgical, low-maintenance solution to create the illusion of thicker hair, a shaved-head look, or concealed scars."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advancements in pigment technology and digital SMP devices ensure hyper-realistic, durable results for all skin types and hair colors."
      },
      {
        title: "Artistic Expertise",
        description: "At our clinic, we combine these innovations with artistic expertise to deliver a transformative, confidence-boosting experience."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="scalp-micropigmentation" />;
};

export default ScalpMicropigmentationPage; 