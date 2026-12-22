import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import { EnquiryModal } from '../components/common/EnquiryForms';
import useStructuredData from '../hooks/useStructuredData';
import HeroSection from '../components/sections/HeroSection';
import OfferingsSection from '../components/sections/OfferingsSection';
import CapabilityBand from '../components/sections/CapabilityBand';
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
  useStructuredData();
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
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zyn-blue focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection onOpenServiceEnquiry={openServiceEnquiry} />
        <OfferingsSection />
        <CapabilityBand />
        <CoursesSection onEnquireCourse={openCourseEnquiry} />
        <ServicesSection onRequestQuote={openServiceEnquiry} />
        <WhatsAppServicesSection onRequestQuote={openServiceEnquiry} />
        <TechStackSection />
        <ProjectsSection />
        <WorkProcessSection />
        <AboutSection />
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
    </div>
  );
}
