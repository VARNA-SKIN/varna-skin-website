import TreatmentTemplate from "@/components/TreatmentTemplate";
import feminineWellnessImg from "@/assets/images/femininewellness.jpeg";

const FeminineWellnessPage = () => {
  const treatmentData = {
    title: "Feminine Wellness",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted partner in feminine wellness. Led by Dr. Anusha, our clinic offers a comprehensive range of treatments to support intimate health, comfort, and confidence at every stage of life. We combine medical expertise, advanced technology, and compassionate care to help you feel your best.",
    whyChoose: [
      {
        title: "Holistic Care",
        description: "We address all aspects of feminine wellness, from hormonal balance to intimate comfort, with a focus on your overall well-being."
      },
      {
        title: "Advanced Technology",
        description: "Our clinic uses the latest medical devices and therapies to deliver safe, effective results with minimal downtime."
      },
      {
        title: "Personalized Support",
        description: "Every woman is unique. We tailor our treatments and support to your individual needs, goals, and preferences."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your wellness journey starts with a private consultation to understand your concerns and create a personalized plan."
      },
      {
        title: "Treatment",
        description: "We offer a range of non-surgical and minimally invasive options, performed in a comfortable, supportive environment."
      },
      {
        title: "Results",
        description: "Most patients experience improved comfort, confidence, and quality of life after treatment."
      },
      {
        title: "Ongoing Care",
        description: "We provide ongoing support and follow-up to help you maintain your results and well-being."
      }
    ],
    whyMatters: [
      {
        title: "Empowering Women",
        description: "Feminine wellness treatments can address a wide range of concerns, helping women feel empowered and confident."
      },
      {
        title: "Comprehensive Solutions",
        description: "We offer solutions for hormonal, physical, and emotional aspects of feminine health."
      }
    ],
    treatments: []
  };

  return <TreatmentTemplate data={treatmentData} imageName="femininewellness" />;
};

export default FeminineWellnessPage; 