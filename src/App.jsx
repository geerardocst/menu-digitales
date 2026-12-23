import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Planes from './components/Planes.jsx';
import BeneficiosPills from './components/BeneficiosPills.jsx';
import Problema from './components/Problema.jsx';
import Comparativa from './components/Comparativa.jsx';
import ComoFunciona from './components/ComoFunciona.jsx';
import Faq from './components/Faq.jsx';
import CtaFinal from './components/CtaFinal.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import './App.css'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => entry.target.classList.add('is-visible'), index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.scroll-reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Planes />
        <BeneficiosPills />
        <Problema />
        <Comparativa />
        <ComoFunciona />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
