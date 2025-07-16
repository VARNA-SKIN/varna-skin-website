import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface TreatmentData {
  title: string;
  introduction: string;
  whyChoose: {
    title: string;
    description: string;
  }[];
  treatments: {
    title: string;
    description: string;
  }[];
  whatToExpect: {
    title: string;
    description: string;
  }[];
  whyMatters: {
    title: string;
    description: string;
  }[];
}

interface TreatmentTemplateProps {
  data: TreatmentData;
  imageName?: string;
}

const TreatmentTemplate = ({ data, imageName }: TreatmentTemplateProps) => {
  const getImageSrc = (title: string) => {
    if (imageName) {
      return `/src/assets/images/${imageName}.png`;
    }
    
    // Convert title to image filename format
    const imageFileName = title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
    
    return `/src/assets/images/${imageFileName}.png`;
  };

  const getAltText = (title: string) => {
    return `Before ${title}`;
  };

  return (
    <div className="pt-16">
      {/* Back to Specialities Button - Mobile Only */}
      <div className="md:hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 mt-4">
        <Link to="/specialities">
          <Button variant="outline" className="flex items-center gap-2 w-full justify-center">
            <ArrowLeft className="h-4 w-4" />
            Back to Procedures
          </Button>
        </Link>
      </div>

      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">{data.title}</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md">
            <CardContent className="p-8">
              <p className="text-[#4B5563] text-base leading-relaxed">{data.introduction}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Why Choose Varna Skin, Laser & Hair Transplant Centre?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.whyChoose.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-[#1E3A8A]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#4B5563]">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Treatments Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Our {data.title} Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.treatments.map((treatment, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-[#1E3A8A]">{treatment.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#4B5563]">{treatment.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            What to Expect from {data.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.whatToExpect.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-[#1E3A8A]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#4B5563]">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Treatment Matters Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Why {data.title} Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.whyMatters.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-[#1E3A8A]">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#4B5563]">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After - Commented out for future use
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1E3A8A] text-center mb-8">
            Before and After Treatment Results
          </h2>
          <Card className="shadow-md">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#D1D5DB] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">Before Treatment</span>
                  </div>
                </div>
                <div className="hidden md:block w-px h-72 bg-gray-300"></div>
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-[#F3F4F6] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium">After Treatment</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      */}

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1E3A8A] mb-6">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-lg text-[#4B5563] mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-[#1E3A8A] hover:bg-[#3B82F6] text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TreatmentTemplate;
