import TreatmentTemplate from "@/components/TreatmentTemplate";

const NailSurgeryPage = () => {
  const treatmentData = {
    title: "Nail Surgery",
    introduction: "Welcome to Varna Skin, Laser & Hair Transplant Centre, your trusted destination for expert nail care and restoration. Led by the esteemed Dr. Anusha, our clinic specializes in advanced nail surgery to address conditions such as ingrown toenails, nail infections, and deformities. With a commitment to cutting-edge techniques and personalized care, we offer effective solutions for those seeking relief from nail-related discomfort and restored nail health.",
    whyChoose: [
      {
        title: "Expertise That Matters",
        description: "Dr. Anusha, a distinguished dermatologist and aesthetic specialist, brings exceptional expertise in nail surgery. With extensive training in dermatological procedures and a focus on precision, she leads our team in delivering safe, effective treatments that prioritize patient comfort and outcomes."
      },
      {
        title: "Tailored Treatment Plans",
        description: "We understand that nail conditions—whether ingrown nails, fungal infections, or traumatic deformities—vary in severity and impact. Our personalized treatment plans are meticulously crafted to address your specific concerns, ensuring optimal nail health and functionality."
      },
      {
        title: "Cutting-Edge Technology",
        description: "Leveraging the latest advancements in 2025, our clinic employs state-of-the-art surgical tools and laser-assisted techniques for nail surgery. These minimally invasive methods ensure precision, reduced recovery time, and minimal scarring, delivering exceptional results."
      }
    ],
    treatments: [
      {
        title: "Ingrown Toenail Surgery",
        description: "This procedure corrects painful ingrown toenails by removing the offending nail edge or portion under local anesthesia. Advanced techniques, such as partial nail avulsion with phenolization, prevent recurrence while preserving the nail's natural appearance."
      },
      {
        title: "Nail Biopsy and Tumor Removal",
        description: "For suspicious nail changes or growths, we perform nail biopsies or excisions to diagnose and treat conditions like melanoma or benign tumors. Using precise microsurgical methods, we ensure accurate diagnosis and minimal damage to the nail bed."
      },
      {
        title: "Laser-Assisted Nail Surgery",
        description: "Our CO2 and Nd:YAG lasers assist in treating fungal nail infections (onychomycosis) and nail deformities. Laser therapy targets infected tissue or corrects nail shape with high precision, promoting faster healing and reducing recurrence compared to traditional methods."
      },
      {
        title: "Post-Surgery Nail Care",
        description: "We provide specialized post-surgical care products, including antifungal creams, antibiotic ointments, and protective dressings, to promote healing and prevent infection. Our detailed aftercare guidance ensures healthy nail regrowth and long-term nail health."
      }
    ],
    whatToExpect: [
      {
        title: "Consultation",
        description: "Your journey begins with a thorough consultation with Dr. Anusha, who will assess your nail condition, discuss your symptoms, and design a customized surgical plan to address your needs."
      },
      {
        title: "Procedure",
        description: "Performed in our elegant, state-of-the-art facility, nail surgery takes 30–60 minutes, depending on complexity. Local anesthesia ensures comfort, and advanced techniques minimize discomfort and complications."
      },
      {
        title: "Results",
        description: "Immediate relief from pain or infection is achieved post-surgery, with full nail healing and regrowth within 4–12 weeks, depending on the procedure. Follow-up care ensures optimal outcomes and prevents recurrence."
      },
      {
        title: "Downtime",
        description: "Minimal; expect mild swelling or tenderness for 1–5 days, with dressings changed as needed. Detailed aftercare, including keeping the area clean and avoiding tight footwear, supports swift recovery."
      }
    ],
    whyMatters: [
      {
        title: "Impact on Quality of Life",
        description: "Nail conditions like ingrown toenails, fungal infections, or deformities can cause pain, limit mobility, and affect confidence. Left untreated, they may lead to infections or permanent nail damage."
      },
      {
        title: "Advanced Technology",
        description: "In 2025, advanced nail surgery techniques, including laser-assisted procedures and microsurgery, offer safe, effective solutions with minimal downtime and high success rates."
      },
      {
        title: "Comprehensive Care",
        description: "At our clinic, we combine these innovations with compassionate care to restore nail health and enhance your quality of life."
      }
    ]
  };

  return <TreatmentTemplate data={treatmentData} imageName="nail-surgery" />;
};

export default NailSurgeryPage; 