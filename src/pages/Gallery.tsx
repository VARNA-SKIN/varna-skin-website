import { useState } from "react";
import interior1 from '../assets/Gallery/interior1.jpg';
import interior2 from '../assets/Gallery/interior2.jpg';
import interior3 from '../assets/Gallery/interior3.jpg';
import interior4 from '../assets/Gallery/interior4.jpg';
import varnaskin1 from '../assets/Gallery/varnaskin1.jpg';
import varnaclinic from '../assets/Gallery/varnaclinic.jpg';
import varnaskinkurnool from '../assets/Gallery/varnaskinkurnool.jpg';
import varnaskin from '../assets/Gallery/varnaskin.jpg';
import varna from '../assets/Gallery/varna.jpg';
import interior5 from '../assets/Gallery/interior5.jpg';
import cellinaPR from '../assets/Device images/Cellina PR.png';
import magicPulse from '../assets/Device images/Magic Pulse.png';
import polylase from '../assets/Device images/Polylase.png';
import milesmanCompact from '../assets/Device images/Milesman Compact.png';
import biAixs from '../assets/Device images/BiAixs.png';
import blauman from '../assets/Device images/Blauman.png';
import utims from '../assets/Device images/UTIMS.png';
import exofacial from '../assets/Device images/Exofacial.png';
import laserToning from '../assets/Before & After/Bi Axis Before After/Laser Toning.png';
import nevus from '../assets/Before & After/Bi Axis Before After/Nevus.png';
import frecklesPigmentation from '../assets/Before & After/Bi Axis Before After/Freckles with pigmentation.png';
import pigmentation from '../assets/Before & After/Bi Axis Before After/Pigmentation.png';
import nevusOta from '../assets/Before & After/Bi Axis Before After/Nevus of Ota.png';
import tattooRemoval1 from '../assets/Before & After/Bi Axis Before After/tattoo removal.png';
import tattooRemoval2 from '../assets/Before & After/Bi Axis Before After/tattoo removal(4).png';
import tattooRemoval3 from '../assets/Before & After/Bi Axis Before After/Tattoo removal(2).png';
import acneScarsPR from '../assets/Before & After/Cellina PR Before After/Acne Scars.png';
import subcisionRF from '../assets/Before & After/Cellina PR Before After/Subcision RF with Nano Fat.jpg';
import acneScarsJPG from '../assets/Before & After/Cellina PR Before After/Acne Scars.jpg';
import exofacial1 from '../assets/Before & After/Exofacial Before After/Exofacial Poster-01.png';
import exofacial2 from '../assets/Before & After/Exofacial Before After/Exofacial Poster-02.png';
import exofacial3 from '../assets/Before & After/Exofacial Before After/Exofacial Poster-03.png';
import exofacial4 from '../assets/Before & After/Exofacial Before After/Exofacial Poster-04.png';
import inaugurationImage7 from '../assets/Inaguration/image7.jpg';
import inaugurationImage6 from '../assets/Inaguration/image6.jpg';
import inaugurationImage5 from '../assets/Inaguration/image5.jpg';
import inaugurationImage4 from '../assets/Inaguration/image4.jpg';
import inaugurationImage3 from '../assets/Inaguration/image3.jpg';
import inaugurationImage2 from '../assets/Inaguration/image2.jpg';
import inaugurationImage1 from '../assets/Inaguration/image1.jpg';
import inaugurationImage0 from '../assets/Inaguration/image0.jpg';

const clinicPhotos = [
  { src: interior2, alt: "Clinic Interior 2" },
  { src: interior3, alt: "Clinic Interior 3" },
  { src: interior4, alt: "Clinic Interior 4" },
  { src: interior5, alt: "Clinic Interior 5" },
  { src: varnaskin1, alt: "Varna Skin Clinic 1" },
  { src: varnaclinic, alt: "Varna Clinic Interior" },
  { src: varnaskinkurnool, alt: "Varna Skin Clinic Kurnool" },
  { src: varnaskin, alt: "Varna Skin Clinic" },
  { src: varna, alt: "Varna Clinic" }
];

const laserEquipment = [
  { src: cellinaPR, alt: "Cellina PR Laser Equipment", description: "Used for microneedling and skin rejuvenation treatments." },
  { src: magicPulse, alt: "Magic Pulse Laser Equipment", description: "Effective for laser hair removal and pigmentation treatments." },
  { src: polylase, alt: "Polylase Laser Equipment", description: "Advanced laser for hair removal and vascular lesions." },
  { src: milesmanCompact, alt: "Milesman Compact Laser Equipment", description: "High-power diode laser for permanent hair reduction." },
  { src: biAixs, alt: "BiAixs Laser Equipment", description: "Used for fractional CO2 laser resurfacing and scar revision." },
  { src: blauman, alt: "Blauman Laser Equipment", description: "Specialized for tattoo removal and pigmentation." },
  { src: utims, alt: "UTIMS Laser Equipment", description: "Ultrasound-based device for non-surgical skin tightening." },
  { src: exofacial, alt: "Exofacial Laser Equipment", description: "Hydrafacial and deep skin cleansing treatments." }
];

const beforeAfterImages = [
  { src: laserToning, label: "Laser Toning - Bi Axis" },
  { src: nevus, label: "Nevus - Bi Axis" },
  { src: frecklesPigmentation, label: "Freckles & Pigmentation - Bi Axis" },
  { src: pigmentation, label: "Pigmentation - Bi Axis" },
  { src: nevusOta, label: "Nevus of Ota - Bi Axis" },
  { src: tattooRemoval1, label: "Tattoo Removal - Bi Axis" },
  { src: tattooRemoval2, label: "Tattoo Removal - Bi Axis" },
  { src: tattooRemoval3, label: "Tattoo Removal - Bi Axis" },
  { src: acneScarsPR, label: "Acne Scars - Cellina PR" },
  { src: subcisionRF, label: "Subcision RF with Nano Fat - Cellina PR" },
  { src: acneScarsJPG, label: "Acne Scars  - Cellina PR" },
  { src: exofacial1, label: "Exofacial Result " },
  { src: exofacial2, label: "Exofacial Result " },
  { src: exofacial3, label: "Exofacial Result " },
  { src: exofacial4, label: "Exofacial Result " },
];

const inaugurationImages = [
  { src: inaugurationImage7, alt: "Inauguration Day - Image 7" },
  { src: inaugurationImage6, alt: "Inauguration Day - Image 6" },
  { src: inaugurationImage5, alt: "Inauguration Day - Image 5" },
  { src: inaugurationImage4, alt: "Inauguration Day - Image 4" },
  { src: inaugurationImage3, alt: "Inauguration Day - Image 3" },
  { src: inaugurationImage2, alt: "Inauguration Day - Image 2" },
  { src: inaugurationImage1, alt: "Inauguration Day - Image 1" },
  { src: inaugurationImage0, alt: "Inauguration Day - Image 0" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
            Witness the transformative results of our treatments and see our advanced laser equipment.
          </p>
        </div>
      </section>

      {/* Clinic Photos Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8">Clinic Photos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinicPhotos.map((image, index) => (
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
                    <p className="text-lg font-semibold">Clinic Photo</p>
                    <p className="text-sm">Click to view</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Laser Equipment Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8">Laser Equipment</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {laserEquipment.map((image, index) => (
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
                    <p className="text-lg font-semibold">{image.alt}</p>
                    <p className="text-sm">Click to view</p>
                  </div>
                </div>
                <div className="p-4 bg-white text-gray-700 text-sm text-center">
                  {image.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8">Before & After Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beforeAfterImages.map((image, index) => (
              <div
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                onClick={() => openLightbox(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.label}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <p className="text-lg font-semibold">{image.label}</p>
                    <p className="text-sm">Click to view</p>
                  </div>
                </div>
                <div className="p-4 bg-white text-gray-700 text-sm text-center">
                  {image.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inauguration Day Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8">Inauguration Day</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inaugurationImages.map((image, index) => (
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
                    <p className="text-lg font-semibold">Inauguration Day</p>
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
              className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain"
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
