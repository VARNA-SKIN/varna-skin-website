import TreatmentTemplate from "@/components/TreatmentTemplate";

const EarlobeRepairPage = () => {
  const treatmentData = {
    title: "Earlobe Repair",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for restoring the natural beauty and functionality of your earlobes. Led by the esteemed Dr. Anusha, our clinic specializes in advanced earlobe repair procedures to address torn, stretched, or damaged earlobes. With a commitment to cutting-edge techniques and personalized care, we offer transformative solutions for those seeking to regain confidence and wear earrings comfortably again.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings exceptional expertise in earlobe repair. With extensive training in cosmetic dermatology and surgical precision, she leads our team in delivering safe, aesthetically pleasing results that restore the natural contour of your earlobes."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that earlobe damage—whether from heavy earrings, trauma, or gauging—varies in severity and complexity. Our personalized treatment plans are meticulously crafted to address your specific concerns, ensuring seamless repairs tailored to your aesthetic and functional goals."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art surgical and laser-assisted techniques for earlobe repair. These minimally invasive methods ensure precision, minimal scarring, and rapid recovery, delivering natural-looking results."
      }
    ],
    treatments: [
      {
        title: "Surgical Earlobe Repair",
        description: "This precise surgical procedure repairs torn or split earlobes by carefully stitching the damaged tissue under local anesthesia. Using advanced suturing techniques, we restore the earlobe's natural shape, allowing for re-piercing after healing, typically within 3–6 months."
      },
      {
        title: "Laser-Assisted Earlobe Reconstruction",
        description: "For complex cases, such as stretched or gauged earlobes, we combine surgical repair with laser technology (e.g., fractional CO2 laser) to refine tissue edges and promote collagen production. This enhances healing and minimizes scarring, ensuring a smooth, natural appearance."
      },
      {
        title: "Keloid Earlobe Treatment",
        description: "For earlobes affected by keloid scars due to piercing or trauma, we offer specialized treatments combining surgical excision with intralesional steroid injections or laser therapy. This approach reduces keloid recurrence and restores a smooth earlobe contour."
      },
      {
        title: "Post-Treatment Care",
        description: "We provide specialized aftercare products, including antibiotic ointments and scar-minimizing creams, to promote healing and prevent infection. Our detailed aftercare instructions ensure optimal recovery and long-lasting results."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your earlobe condition, discuss your goals, and design a customized repair plan tailored to your needs."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, earlobe repair takes 30–60 minutes per earlobe. Local anesthesia ensures comfort, and precise techniques minimize discomfort and scarring."
      },
      {
        title: "Results",
        description: "Immediate restoration of earlobe shape is visible post-procedure, with full healing and final results within 4–8 weeks. Re-piercing is possible after complete recovery, guided by our experts."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild swelling or redness for 1–3 days, with sutures (if used) removed within 7–10 days. Detailed aftercare, including avoiding pressure on the earlobes, ensures proper healing."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Confidence",
        description: "Torn, stretched, or keloid-affected earlobes can impact confidence and limit your ability to wear earrings. Common causes include heavy jewelry, accidental tears, or gauging, which can leave earlobes damaged or asymmetrical."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced surgical and laser-assisted techniques make earlobe repair safer, faster, and more effective, with minimal scarring and natural results."
      },
      {
        title: "Compassionate Care",
        description: "At our clinic, we combine these innovations with compassionate care to restore both the function and aesthetics of your earlobes."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="earlobe-repair" />;
};

export default EarlobeRepairPage; 