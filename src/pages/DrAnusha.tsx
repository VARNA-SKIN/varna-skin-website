import React from 'react';
import { Container, Typography } from '@mui/material';
import drAnushaImage from '../assets/images/AnushaNagral.jpg';

const DrAnusha: React.FC = () => {
  return (
    <div className="pt-24 bg-gray-50">
      <Container maxWidth="lg">
        {/* Header */}
        <header className="bg-hero-gradient py-12 px-4 sm:px-6 lg:px-8 text-center rounded-lg shadow-md mb-12">
          <Typography 
            variant="h2" 
            component="h1" 
            className="font-bold text-primary mb-4"
            sx={{
              fontSize: {
                xs: '2.5rem',
                sm: '3rem',
                md: '3.5rem',
              }
            }}
          >
            About Dr. Anusha Nagral Reddy
          </Typography>
          <Typography 
            variant="h5" 
            className="text-gray-text"
            sx={{
              fontSize: {
                xs: '1.2rem',
                sm: '1.4rem',
                md: '1.6rem',
              }
            }}
          >
            Excellence in Dermatology, Laser & Aesthetic Care
          </Typography>
        </header>

        {/* Introduction with Image */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/3">
              <img 
                src={drAnushaImage}
                alt="Dr. Anusha Nagral Reddy, Dermatologist"
                className="w-full max-w-md mx-auto object-contain shadow-lg rounded-lg"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-2/3">
              <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
                Dr. Anusha, M.B.B.S., M.D. (DVL),FAM, is a renowned dermatologist specializing in skin, hair, and laser treatments. With a passion for helping patients achieve healthy, radiant skin, she combines advanced technology with a personalized approach to care.
              </Typography>
              <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
                With over a decade of experience, Dr. Anusha is known for her expertise in medical, surgical, and cosmetic dermatology. She is dedicated to providing safe, effective, and evidence-based treatments tailored to each patient's unique needs.
              </Typography>
            </div>
          </div>
        </section>

        {/* Divider */}
        <hr className="my-12 border-t border-gray-200" />

        {/* Academic Excellence */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">🎓 Academic Excellence & Training</h2>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Anusha's academic journey reflects her commitment to continuous learning and clinical excellence:
          </Typography>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-2">
            <li>M.B.B.S. – Bachelor of Medicine and Bachelor of Surgery</li>
            <li>M.D. – Doctor of Medicine in Dermatology, Venereology & Leprosy</li>
            <li>Fellowship in dermatosurgery and aesthetics from surat, gujarat,India</li>
            <li>Special training in anti-aging procedure like fillers and botox from Mumbai, Maharashtra, India</li>
            <li>Laser hands on training from delhi,India</li>
          </ul>
          <Typography paragraph className="mt-4 text-lg text-gray-800 leading-relaxed">
            Her qualifications empower her to deliver the latest and safest treatments in dermatology and aesthetics.
          </Typography>
        </section>

        {/* Clinical Specialties */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">🌟 Clinical Specialties</h2>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Anusha offers a comprehensive range of dermatological services, with special expertise in:
          </Typography>
          <div className="space-y-8 mt-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Pigmentation Disorders</h3>
              <Typography paragraph className="text-lg text-gray-700 leading-relaxed">
                Specialized diagnosis and advanced treatments for melasma, vitiligo, post-inflammatory hyperpigmentation, and other pigmentary concerns, using topical therapies, chemical peels, and laser technology.
              </Typography>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Acne & Scar Management</h3>
              <Typography paragraph className="text-lg text-gray-700 leading-relaxed">
                Comprehensive care for all types of acne and acne scars, including medical therapy, chemical peels, microneedling, subcision, and laser resurfacing for smoother, clearer skin.
              </Typography>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Anti-Aging & Aesthetic Procedures</h3>
              <Typography paragraph className="text-lg text-gray-700 leading-relaxed">
                Personalized anti-aging solutions such as Botox, fillers, PRP (Platelet-Rich Plasma), thread lifts, and skin rejuvenation treatments to restore youthful radiance and confidence.
              </Typography>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Laser & Light-Based Therapies</h3>
              <Typography paragraph className="text-lg text-gray-700 leading-relaxed">
                State-of-the-art laser treatments for hair removal, pigmentation, scars, skin toning, and tattoo removal, ensuring safe and effective results with minimal downtime.
              </Typography>
            </div>
          </div>
        </section>

        {/* Patient Philosophy */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">💎 Patient-Centered Philosophy</h2>
          <blockquote className="border-l-4 border-primary pl-4 italic text-xl text-gray-700 my-4">
            "Every patient deserves to feel confident in their skin. My mission is to provide compassionate, ethical, and personalized care for every individual."
          </blockquote>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Anusha is known for her empathetic approach, clear communication, and dedication to patient education. She believes in empowering patients to make informed decisions about their skin health.
          </Typography>
        </section>

        {/* Practice Vision */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">🌱 Vision for the Future</h2>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Anusha envisions a future where advanced dermatological care is accessible, stigma-free, and tailored to each patient's needs. She is committed to continuous learning and innovation to bring the best of global dermatology to her community.
          </Typography>
        </section>

        {/* CTA */}
        <section className="text-center py-12">
          <h3 className="text-2xl font-bold text-black-text mb-2">Ready to begin your journey to healthy, beautiful skin?</h3>
          <p className="text-lg text-gray-text">Schedule a consultation or visit our clinic to experience expert, personalized dermatology care.</p>
        </section>
      </Container>
    </div>
  );
};

export default DrAnusha; 