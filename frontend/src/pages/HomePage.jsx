import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import { EnquiryModal } from '../components/common/EnquiryForms';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import CoursesSection from '../components/sections/CoursesSection';
import ServicesSection from '../components/sections/ServicesSection';
import WhatsAppServicesSection from '../components/sections/WhatsAppServicesSection';
import TechStackSection from '../components/sections/TechStackSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import WorkProcessSection from '../components/sections/WorkProcessSection';
import AchievementsSection from '../components/sections/AchievementsSection';
import TrainingVideoSection from '../components/sections/TrainingVideoSection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [modalState, setModalState] = useState({ type: null, value: '' });

  const openCourseEnquiry = (courseTitle = '') => {
    if (courseTitle) setSelectedCourse(courseTitle);
    setModalState({ type: 'course', value: courseTitle });
  };

  const openServiceEnquiry = (serviceTitle = '') => {
    if (serviceTitle) setSelectedService(serviceTitle);
    setModalState({ type: 'service', value: serviceTitle });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex flex-col"
    >
      <Navbar
        onOpenCourseEnquiry={openCourseEnquiry}
        onOpenServiceEnquiry={openServiceEnquiry}
      />
      <main className="flex-1">
        <HeroSection
          onOpenCourseEnquiry={openCourseEnquiry}
          onOpenServiceEnquiry={openServiceEnquiry}
        />
        <AboutSection />
        <CoursesSection onEnquireCourse={openCourseEnquiry} />
        <ServicesSection onRequestQuote={openServiceEnquiry} />
        <WhatsAppServicesSection onRequestQuote={openServiceEnquiry} />
        <TechStackSection />
        <ProjectsSection />
        <WorkProcessSection />
        <AchievementsSection />
        <TrainingVideoSection />
        <FaqSection />
        <ContactSection
          preselectedService={selectedService}
          preselectedCourse={selectedCourse}
          onOpenCourseEnquiry={openCourseEnquiry}
          onOpenServiceEnquiry={openServiceEnquiry}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <EnquiryModal
        modalType={modalState.type}
        preselectedValue={modalState.value}
        onClose={() => setModalState({ type: null, value: '' })}
      />
    </motion.div>
  );
}
