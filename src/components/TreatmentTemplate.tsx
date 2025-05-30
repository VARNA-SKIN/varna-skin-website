
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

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
    <main className="pt-16">
      {/* Header */}
      <header className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">{data.title}</h1>
        </div>
      </header>

      {/* Introduction */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-md bg-white">
            <CardContent className="p-8">
              <p className="text-gray-700 text-base leading-relaxed">
                {data.introduction}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">
            Why Choose Dr. Varna's Skin, Hair & Laser Clinic?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.whyChoose.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-secondary">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Treatments Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">
            Our {data.title} Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.treatments.map((treatment, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{treatment.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    {treatment.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before and After */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary text-center mb-8">
            Before and After Treatment Results
          </h2>
          <Card className="shadow-md bg-secondary">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 text-center">
                  <img 
                    src={getImageSrc(data.title)}
                    alt={getAltText(data.title)}
                    className="w-72 h-72 mx-auto rounded-lg mb-4 object-cover shadow-md"
                    loading="lazy"
                  />
                  <p className="text-primary font-medium">Before Treatment</p>
                </div>
                <div className="hidden md:block w-px h-72 bg-accent"></div>
                <div className="flex-1 text-center">
                  <div className="w-72 h-72 mx-auto bg-gray-100 rounded-lg mb-4 flex items-center justify-center shadow-md">
                    <span className="text-gray-600 font-medium">After Treatment</span>
                  </div>
                  <p className="text-primary font-medium">After Treatment</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Ready to Start Your Treatment?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Book a consultation with our experts to discuss the best treatment plan for you.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 text-lg transition-all duration-300 hover:scale-105">
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default TreatmentTemplate;
