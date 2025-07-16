import TreatmentTemplate from "@/components/TreatmentTemplate";
import vaginalRejuvenationImg from "@/assets/images/Vaginal-Rejuvenation.jpg";

const VaginalRejuvenationPage = () => {
  const treatmentData = {
    title: "Vaginal Rejuvenation",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your destination for advanced vaginal rejuvenation. Led by Dr. Anusha, our clinic specializes in state-of-the-art treatments to restore comfort, tone, and confidence. We use the latest technology and a patient-centered approach to deliver safe, effective, and natural results.",
    whyChoose: [
      {
        title: "Expert Care",
        description: "Dr. Vijayalaxmi is highly experienced in vaginal rejuvenation, offering both laser and radiofrequency treatments for optimal results."
      },
      {
        title: "Advanced Technology",
        description: "We use FDA-approved devices and evidence-based protocols to ensure safety, comfort, and effectiveness."
      },
      {
        title: "Personalized Results",
        description: "Every treatment is tailored to your unique anatomy and goals, ensuring natural, lasting improvements."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a confidential consultation to discuss your needs and expectations."
      },
      {
        title: "Treatment",
        description: "Procedures are performed in our modern clinic, using gentle, minimally invasive techniques for your comfort."
      },
      {
        title: "Results",
        description: "Most women notice improved tone, comfort, and confidence within a few weeks. Multiple sessions may be recommended for best results."
      },
      {
        title: "Aftercare",
        description: "We provide detailed aftercare guidance and support to ensure a smooth recovery and lasting benefits."
      }
    ],
    whyMatters: [
      {
        title: "Restoring Confidence",
        description: "Vaginal rejuvenation can address concerns related to aging, childbirth, or hormonal changes, helping women feel confident and comfortable."
      },
      {
        title: "Enhancing Quality of Life",
        description: "Our treatments support both physical and emotional well-being, empowering women at every stage of life."
      }
    ],
    treatments: []
  };

  return <TreatmentTemplate data={treatmentData} imageName="Vaginal-Rejuvenation" />;
};

export default VaginalRejuvenationPage; 