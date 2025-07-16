import TreatmentTemplate from "@/components/TreatmentTemplate";
import blog1 from "@/assets/images/blog1.jpeg";

const AestheticGynecologyPage = () => {
  const treatmentData = {
    title: "Aesthetic Gynecology",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for advanced aesthetic gynecology. Led by Dr. Anusha, our clinic specializes in modern surgical and non-surgical treatments to enhance feminine wellness, confidence, and quality of life. We combine expertise, compassion, and the latest technology to deliver safe, effective, and personalized care for every woman.",
    whyChoose: [
      {
        title: "Expert Care",
        description: "Dr. Vijayalaxmi is a leading expert in aesthetic gynecology, offering a full range of treatments with a focus on safety, comfort, and natural results."
      },
      {
        title: "Advanced Technology",
        description: "Our clinic uses state-of-the-art lasers, radiofrequency, and regenerative therapies to address intimate concerns with minimal downtime."
      },
      {
        title: "Personalized Approach",
        description: "Every treatment plan is tailored to your unique needs, goals, and comfort, ensuring the best possible outcomes."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a confidential consultation to discuss your concerns and goals. Dr. Anusha will recommend the most suitable options for you."
      },
      {
        title: "Procedure",
        description: "Treatments are performed in our modern clinic, using advanced techniques for minimal discomfort and optimal results."
      },
      {
        title: "Results",
        description: "Most patients notice improvements in comfort, appearance, and confidence within weeks. Multiple sessions may be recommended for best results."
      },
      {
        title: "Aftercare",
        description: "We provide detailed aftercare instructions and ongoing support to ensure a smooth recovery and lasting benefits."
      }
    ],
    whyMatters: [
      {
        title: "Empowering Wellness",
        description: "Aesthetic gynecology can address both functional and aesthetic concerns, improving quality of life and self-esteem."
      },
      {
        title: "Holistic Support",
        description: "We support your physical and emotional well-being throughout your treatment journey."
      }
    ],
    treatments: []
  };

  return <TreatmentTemplate data={treatmentData} imageName="blog1" />;
};

export default AestheticGynecologyPage; 