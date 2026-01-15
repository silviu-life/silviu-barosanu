"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const problems = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      title: "CONFUZIE TOTALA",
      description: 'Keto, intermittent fasting, paleo — fiecare "expert" de pe internet spune altceva. Nu mai stii ce sa crezi si pe cine sa asculti.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12,6 12,12 16,14" />
        </svg>
      ),
      title: "ZERO TIMP",
      description: "Program incarcat, familie, responsabilitati. Nu ai 2 ore pe zi pentru sala si meal prep complex. Viata merge inainte fara tine.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 20V10" />
          <path d="M12 20V4" />
          <path d="M6 20v-6" />
        </svg>
      ),
      title: "DIETE YO-YO",
      description: "Slabesti 5kg, apoi revii la greutatea initiala. Si ciclul se repeta la infinit. Nici o dieta nu functioneaza pe termen lung.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      title: "ENERGIE ZERO",
      description: "Te trezesti obosit, treci prin zi pe pilot automat, nu mai ai energie pentru familie sau pentru tine. Simti ca imbatranesti.",
    },
  ];

  const benefits = [
    {
      title: "Antrenamente de 30-45 minute",
      description: "3-4 ori pe saptamana. Nu 2 ore zilnic. Eficienta maxima.",
    },
    {
      title: "Plan de nutritie simplu",
      description: "Fara meal prep de 3 ore. Mese adaptate pentru calatorii si events.",
    },
    {
      title: "Rezultate vizibile in 30 de zile",
      description: "Transformari complete in 90 de zile. Garantat.",
    },
    {
      title: "Suport si accountability 24/7",
      description: "Nu te las singur. Coaching personal + comunitate de support.",
    },
  ];

  const testimonials = [
    {
      result: "-12KG IN 90 ZILE",
      text: '"Am incercat 5 diete diferite in 3 ani. Nimic nu a functionat pana nu am lucrat cu Silviu. Sistemul lui este simplu, practic si functioneaza pentru viata mea ocupata de antreprenor."',
      name: "Andrei M.",
      role: "Antreprenor, 38 ani",
      initial: "A",
    },
    {
      result: "-8KG + ENERGIE 3X",
      text: '"Nu mai credeam ca pot arata sau simti asa. La 42 de ani am mai multa energie decat aveam la 30. Colegii si familia au observat diferenta imediat."',
      name: "Mihai D.",
      role: "Manager IT, 42 ani",
      initial: "M",
    },
    {
      result: "-15KG IN 4 LUNI",
      text: '"Lucrez remote din UK si calatoresc constant. Silviu m-a ajutat sa imi adaptez programul pentru acest stil de viata. Rezultatele au venit mai repede decat ma asteptam."',
      name: "Cristian P.",
      role: "Software Engineer, 35 ani",
      initial: "C",
    },
  ];

  const credentials = [
    "Certificari Internationale",
    "500+ Clienti Transformati",
    "Specializare Profesionisti",
    "Coaching Online & Grupuri",
  ];

  const processSteps = [
    {
      number: "01",
      title: "CONSULTATIE GRATUITA",
      description: "30 de minute in care analizam situatia ta actuala, obiectivele si obstacolele. Fara obligatii.",
    },
    {
      number: "02",
      title: "PLAN PERSONALIZAT",
      description: "Creez un plan de nutritie si antrenament adaptat vietii tale, programului si preferintelor.",
    },
    {
      number: "03",
      title: "IMPLEMENTARE + SUPORT",
      description: "Pui in practica cu suportul meu 24/7. Ajustari in timp real, fara ghicitori.",
    },
    {
      number: "04",
      title: "REZULTATE GARANTATE",
      description: "In 90 de zile vezi transformarea. Fizic, mental, energetic. Garantat.",
    },
  ];

  const faqs = [
    {
      question: "Nu am timp pentru sala. Functioneaza pentru mine?",
      answer: 'Da, sistemul meu e creat specific pentru oameni ocupati. Antrenamentele dureaza 30-45 de minute, 3-4 ori pe saptamana. Poti sa le faci acasa, la hotel sau la sala — unde iti convine. Nu ai nevoie de 2 ore pe zi.',
    },
    {
      question: "Calatoresc mult. Cum ma descurc?",
      answer: "Programele mele sunt flexibile si adaptate pentru calatorii. Ai optiuni de antrenament fara echipament si ghid pentru alimentatie in deplasari, restaurante si events de business.",
    },
    {
      question: "Cat costa programul?",
      answer: "Investitia variaza intre 1000-2500 lei/luna, in functie de tipul de program ales. Este o investitie in tine, nu o cheltuiala. La consultatia gratuita discutam optiunile si gasim varianta potrivita pentru tine.",
    },
    {
      question: "Am incercat multe diete si nimic n-a functionat. De ce ar fi diferit?",
      answer: "Pentru ca nu iti dau o dieta generica. Iti dau un sistem personalizat pentru viata ta, cu suport constant si accountability. Nu te las singur sa te descurci — sunt cu tine in fiecare pas.",
    },
    {
      question: "Cat de repede vad rezultate?",
      answer: 'Primele rezultate vizibile apar in 2-4 saptamani. Transformari semnificative in 90 de zile. Dar mai important, iti creezi obiceiuri sustenabile pe termen lung — nu pierzi 10kg ca sa le pui inapoi.',
    },
  ];

  return (
    <>
      {/* Navigation */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="container">
          <a href="#" className="logo">
            SILVIU <span>BAROSANU</span>
          </a>
          <Link href="/survey" className="btn btn-primary nav-cta">
            Incepe Acum
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Coaching Premium pentru Profesionisti</div>
            <h1>
              <span className="line">
                <span>PIERDE GRASIMEA.</span>
              </span>
              <span className="line">
                <span>
                  CASTIGA <span className="accent">ENERGIE.</span>
                </span>
              </span>
              <span className="line">
                <span>TRANSFORMA-TI VIATA.</span>
              </span>
            </h1>
            <p className="hero-subtitle">
              Transformari vizibile garantate in 90 de zile pentru barbati profesionisti ocupati — fara diete extreme, fara ore interminabile la sala, fara bullshit.
            </p>
            <div className="hero-cta">
              <Link href="/survey" className="btn btn-primary">
                Descopera Programul Potrivit
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a href="#proces" className="btn btn-outline">
                Cum Functioneaza
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h4>500+</h4>
                <p>Clienti Transformati</p>
              </div>
              <div className="stat-item">
                <h4>10+</h4>
                <p>Ani Experienta</p>
              </div>
              <div className="stat-item">
                <h4>90</h4>
                <p>Zile Rezultate</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-container">
              <Image
                src="/hero.png"
                alt="Silviu Barosanu - Coach Fitness"
                fill
                style={{ objectFit: "cover", objectPosition: "right center" }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="problems" id="problema">
        <div className="container">
          <div className="problems-header">
            <h2 className="section-title">
              TE <span className="accent">RECUNOSTI?</span>
            </h2>
            <p className="problems-subtitle">
              Daca esti un profesionist ocupat, probabil te confrunti cu cel putin una dintre aceste situatii:
            </p>
          </div>
          <div className="problems-grid">
            {problems.map((problem, index) => (
              <div className="problem-card" key={index}>
                <div className="problem-card-icon">{problem.icon}</div>
                <h4>{problem.title}</h4>
                <p>{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="solution" id="solutie">
        <div className="container">
          <div className="solution-visual">
            <div className="solution-number">01</div>
            <div className="solution-box">
              <h3 style={{ fontSize: "1.75rem", marginBottom: "1rem" }}>
                SISTEMUL <span className="accent">BAROSANU</span>
              </h3>
              <p style={{ color: "var(--gray-light)", fontSize: "0.9375rem" }}>
                Un sistem complet de transformare optimizat pentru profesionisti cu timp limitat. Nutritie + Antrenament + Mindset + Accountability.
              </p>
            </div>
          </div>
          <div className="solution-content">
            <h2 className="section-title">
              SOLUTIA PENTRU <span className="accent">BARBATI LIPSITI DE TIMP</span>
            </h2>
            <p>
              Nu mai ai nevoie de diete extreme sau ore interminabile la sala. Ai nevoie de un sistem testat, personalizat pentru viata ta, si de cineva care sa te tina responsabil.
            </p>
            <ul className="benefits-list">
              {benefits.map((benefit, index) => (
                <li key={index}>
                  <div className="benefit-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  </div>
                  <div className="benefit-text">
                    <strong>{benefit.title}</strong>
                    <span>{benefit.description}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/survey" className="btn btn-primary">
              Incepe Transformarea
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" id="testimoniale">
        <div className="container">
          <div className="testimonials-header">
            <h2 className="section-title">
              REZULTATE <span className="accent">REALE</span>
            </h2>
            <p className="problems-subtitle">Profesionisti ca tine care au ales sa isi transforme viata</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div className="testimonial-card" key={index}>
                <div className="testimonial-result">{testimonial.result}</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.initial}</div>
                  <div className="author-info">
                    <h5>{testimonial.name}</h5>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="despre">
        <div className="container">
          <div className="about-image">
            <div className="about-image-container">
              <Image
                src="/silviu.png"
                alt="Silviu Barosanu - Coach Fitness"
                fill
                style={{ objectFit: "cover", objectPosition: "left center" }}
              />
            </div>
            <div className="about-experience">
              <h4>10+</h4>
              <p>Ani Experienta</p>
            </div>
          </div>
          <div className="about-content">
            <h2 className="section-title">
              DESPRE <span className="accent">SILVIU</span>
            </h2>
            <p>
              Sunt Silviu Barosanu si in ultimii 10+ ani am ajutat sute de profesionisti ocupati sa isi transforme corpul si viata. Nu vand vise — vand rezultate. Si le livrez.
            </p>
            <p>
              Am creat un sistem specific pentru oameni ca tine: ambitiosi, ocupati, si satui de sfaturi generice care nu functioneaza in lumea reala. Sistemul meu e testat, optimizat si personalizat pentru fiecare client.
            </p>
            <div className="credentials-grid">
              {credentials.map((credential, index) => (
                <div className="credential-item" key={index}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                  </svg>
                  <span>{credential}</span>
                </div>
              ))}
            </div>
            <Link href="/survey" className="btn btn-primary">
              Hai sa Vorbim
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process" id="proces">
        <div className="container">
          <div className="process-header">
            <h2 className="section-title">
              CUM <span className="accent">FUNCTIONEAZA?</span>
            </h2>
            <p className="problems-subtitle">4 pasi simpli spre transformarea ta</p>
          </div>
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <div className="process-step" key={index}>
                <div className="step-number">{step.number}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <div className="container">
          <div className="faq-header">
            <h2 className="section-title">
              INTREBARI <span className="accent">FRECVENTE</span>
            </h2>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div className={`faq-item ${activeFaq === index ? "active" : ""}`} key={index}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  {faq.question}
                  <span className="faq-icon"></span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta" id="contact">
        <div className="container">
          <h2 className="section-title">
            GATA SA ITI <span style={{ color: "var(--white)" }}>TRANSFORMI VIATA?</span>
          </h2>
          <p className="cta-subtitle">
            Programeaza o consultatie gratuita de 30 de minute. Fara obligatii, fara presiune. Doar o conversatie sincera despre obiectivele tale.
          </p>
          <Link href="/survey" className="btn btn-outline">
            Descopera Programul Potrivit
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <p className="cta-guarantee">Consultatie 100% gratuita - Fara obligatii - Raspuns in 24h</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2024 Silviu Barosanu. Toate drepturile rezervate.</p>
          <div className="footer-links">
            <a href="#">Politica de Confidentialitate</a>
            <a href="#">Termeni si Conditii</a>
            <a href="mailto:contact@silviubarosanu.ro">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
