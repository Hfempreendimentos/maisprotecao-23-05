import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import CourseModalities from '../components/CourseModalities';
import FeaturedCourses from '../components/FeaturedCourses';
import Differentials from '../components/Differentials';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import Clients from '../components/Clients';
import Footer from '../components/Footer';

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Header />
      <Hero />
      <About />
      <CourseModalities />
      <FeaturedCourses />
      <Clients />
      <Differentials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default HomePage;