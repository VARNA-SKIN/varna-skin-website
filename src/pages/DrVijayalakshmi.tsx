import React from 'react';
import { Container, Typography, Box, List, ListItem, ListItemIcon } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DrVijayalakshmi: React.FC = () => {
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
            About Dr. E. Vijayalakshmi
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
            Elevating Women's Health With Compassion, Innovation & Expertise
          </Typography>
        </header>

        {/* Introduction */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. E. Vijayalakshmi, M.B.B.S., D.G.O., FRM, is a distinguished consultant in Obstetrics and Gynecology, with advanced training and specialization in Reproductive Medicine, Aesthetic Gynecology, and Laparoscopic Surgery. Her reputation is built on clinical excellence, ethical practice, and patient-centered care.
          </Typography>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            With a deep commitment to women's health and over 15 years of medical experience, Dr. Vijayalakshmi brings together traditional values and cutting-edge medical science to offer holistic solutions tailored for each woman at every stage of life.
          </Typography>
        </section>

        {/* Divider */}
        <hr className="my-12 border-t border-gray-200" />

        {/* Academic Excellence */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">🌸 Academic Excellence & Fellowships</h2>
          <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Vijayalakshmi's educational path is marked by continuous learning and specialized training. Her qualifications include:
          </Typography>
          <ul className="list-disc list-inside text-lg text-gray-800 space-y-2">
            <li>M.B.B.S. – Bachelor of Medicine and Bachelor of Surgery</li>
            <li>D.G.O. – Diploma in Gynecology and Obstetrics</li>
            <li>FRM – Fellowship in Reproductive Medicine</li>
            <li>Fellowship in Aesthetic Gynecology</li>
            <li>Fellowship in Advanced Laparoscopic Gynecological Surgery</li>
          </ul>
          <Typography paragraph className="mt-4 text-lg text-gray-800 leading-relaxed">
            These academic milestones empower her with the skills and precision required to address complex gynecological and reproductive challenges with confidence and compassion.
          </Typography>
        </section>
        
        {/* Clinical Specialties */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
            <h2 className="text-3xl font-bold text-primary mb-6">🌟 Clinical Specialties</h2>
            <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
                Dr. Vijayalakshmi's practice spans a wide spectrum of women's health services:
            </Typography>
            
            <div className="space-y-8 mt-6">
                <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Reproductive Medicine & Fertility Care</h3>
                    <Typography paragraph className="text-lg text-gray-700 leading-relaxed">From couples facing infertility to those seeking advanced ART (Assisted Reproductive Technology), Dr. Vijayalakshmi provides:</Typography>
                    <ul className="list-disc list-inside text-lg text-gray-700 space-y-1">
                      <li>Fertility consultations and investigations</li>
                      <li>Ovulation induction and follicular studies</li>
                      <li>IUI (Intrauterine Insemination) and IVF guidance</li>
                      <li>PCOS and endometriosis management</li>
                      <li>Fertility preservation for cancer and delayed family planning</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Aesthetic Gynecology</h3>
                    <Typography paragraph className="text-lg text-gray-700 leading-relaxed">For women who wish to restore or enhance their intimate well-being, she offers:</Typography>
                    <ul className="list-disc list-inside text-lg text-gray-700 space-y-1">
                      <li>Vaginal rejuvenation procedures</li>
                      <li>Labiaplasty and vulvar aesthetics</li>
                      <li>Postpartum cosmetic gynecological care</li>
                      <li>Non-surgical tightening and contouring solutions</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Minimally Invasive Laparoscopic Surgery</h3>
                    <Typography paragraph className="text-lg text-gray-700 leading-relaxed">A master in keyhole surgical techniques, Dr. Vijayalakshmi performs:</Typography>
                    <ul className="list-disc list-inside text-lg text-gray-700 space-y-1">
                      <li>Laparoscopic hysterectomy</li>
                      <li>Ovarian cyst removal</li>
                      <li>Fibroid excision (myomectomy)</li>
                      <li>Endometriosis clearance</li>
                      <li>Diagnostic laparoscopy for chronic pelvic pain</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">✅ Obstetric Care & High-Risk Pregnancy Management</h3>
                    <Typography paragraph className="text-lg text-gray-700 leading-relaxed">Whether it's a joyful first pregnancy or a medically complex case, Dr. Vijayalakshmi provides:</Typography>
                    <ul className="list-disc list-inside text-lg text-gray-700 space-y-1">
                      <li>Antenatal care and nutrition planning</li>
                      <li>Safe and monitored labor and delivery</li>
                      <li>Caesarean sections with gentle techniques</li>
                      <li>High-risk pregnancy monitoring (e.g., gestational diabetes, hypertension)</li>
                      <li>Postpartum care and counseling</li>
                    </ul>
                </div>
            </div>
        </section>

        {/* Patient Philosophy */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
            <h2 className="text-3xl font-bold text-primary mb-6">🧡 Patient Philosophy</h2>
            <blockquote className="border-l-4 border-primary pl-4 italic text-xl text-gray-700 my-4">
              "Every woman deserves to feel heard, respected, and cared for. My goal is to provide not just treatment, but trust — where science meets sensitivity."
            </blockquote>
            <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
              Dr. Vijayalakshmi is known for her empathetic bedside manner, detailed consultations, and transparent communication. She believes in building lasting doctor-patient relationships rooted in compassion, dignity, and mutual respect.
            </Typography>
        </section>

        {/* Practice Vision */}
        <section className="bg-white p-8 rounded-lg shadow-sm mb-8">
            <h2 className="text-3xl font-bold text-primary mb-6">🏥 Practice Vision</h2>
            <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
              Dr. Vijayalakshmi envisions a future where women can seek specialized medical care without stigma or hesitation. She is dedicated to:
            </Typography>
            <ul className="space-y-2">
                <li className="flex items-start">
                    <CheckCircleIcon className="text-primary mr-2 mt-1" />
                    <span className="text-lg text-gray-700">Raising awareness about reproductive health</span>
                </li>
                <li className="flex items-start">
                    <CheckCircleIcon className="text-primary mr-2 mt-1" />
                    <span className="text-lg text-gray-700">Promoting early diagnosis and prevention</span>
                </li>
                <li className="flex items-start">
                    <CheckCircleIcon className="text-primary mr-2 mt-1" />
                    <span className="text-lg text-gray-700">Bridging the gap between aesthetic and clinical gynecology</span>
                </li>
            </ul>
            <h3 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">Our Vision for the Future</h3>
            <Typography paragraph className="text-lg text-gray-800 leading-relaxed">
            Dr. Vijayalakshmi envisions a future where advanced women's healthcare is accessible, stigma-free, and personalized. Through continuous learning and patient feedback, she aims to build a healthcare ecosystem where every woman feels safe, confident, and informed about her health.
            </Typography>
        </section>
        
        {/* CTA */}
        <section className="text-center py-12">
            <h3 className="text-2xl font-bold text-black-text mb-2">Ready to begin your journey to better health?</h3>
            <p className="text-lg text-gray-text">Schedule a consultation or visit our clinic to experience professional, personalized care.</p>
        </section>
      </Container>
    </div>
  );
};

export default DrVijayalakshmi; 