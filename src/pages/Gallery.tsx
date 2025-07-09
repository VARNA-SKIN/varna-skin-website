import { useState } from "react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd07?auto=format&fit=crop&w=400&h=300",
      alt: "Dermatology Laser Equipment",
      category: "Laser Equipment"
    },
    {
      src: "https://images.unsplash.com/photo-1588776814546-ec7e5b1c8b1b?auto=format&fit=crop&w=400&h=300",
      alt: "Dermatoscope for Skin Examination",
      category: "Dermatoscope"
    },
    {
      src: "https://images.unsplash.com/photo-1581093588401-22b8d33c1e7e?auto=format&fit=crop&w=400&h=300",
      alt: "Microneedling Pen",
      category: "Microneedling"
    },
    {
      src: "https://images.unsplash.com/photo-1519494080410-f9aa8f52f1e1?auto=format&fit=crop&w=400&h=300",
      alt: "Laser Hair Removal Machine",
      category: "Laser Hair Removal"
    },
    {
      src: "https://images.unsplash.com/photo-1588776814546-ec7e5b1c8b1b?auto=format&fit=crop&w=400&h=300",
      alt: "Cryotherapy Device",
      category: "Cryotherapy"
    },
    {
      src: "https://images.unsplash.com/photo-1581093588401-22b8d33c1e7e?auto=format&fit=crop&w=400&h=300",
      alt: "PRP Centrifuge",
      category: "PRP Equipment"
    }
  ];

  const openLightbox = (imageSrc: string) => {
    setSelectedImage(imageSrc);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Gallery</h1>
          <p className="text-lg text-gray-700">
            Witness the transformative results of our treatments
          </p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                onClick={() => openLightbox(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <p className="text-lg font-semibold">{image.category}</p>
                    <p className="text-sm">Click to view</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Gallery image"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-2xl hover:text-accent transition-colors duration-300"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Ready for Your Transformation?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Join hundreds of satisfied patients who have achieved their beauty goals with us.
          </p>
          <a href="/book-appointment">
            <button className="bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-3 text-lg rounded-md transition-colors duration-300">
              Book Your Consultation
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
