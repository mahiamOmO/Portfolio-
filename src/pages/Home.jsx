import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Competitions from '../components/Competitions';
import Organizations from '../components/Organizations';
import Blogs from '../components/Blogs';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Competitions />
      <Organizations />
      <Certifications />
      <Blogs />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
