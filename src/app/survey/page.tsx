"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Answer = {
  goal: string | null;
  time: string | null;
  level: string | null;
};

type Recommendation = {
  type: "1on1" | "group" | "leadmagnet";
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  cta: string;
};

const questions = [
  {
    id: "goal",
    title: "CARE ESTE",
    titleAccent: "OBIECTIVUL TAU?",
    subtitle: "Alege obiectivul principal pe care vrei sa il atingi",
    options: [
      {
        value: "fat-loss",
        label: "PIERDERE GRASIME",
        description: "Vreau sa slabesc si sa am un corp definit",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        ),
      },
      {
        value: "muscle",
        label: "MASA MUSCULARA",
        description: "Vreau sa construiesc muschi si forta",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6.5 6.5c1.5-1.5 4-1.5 5.5 0l.5.5.5-.5c1.5-1.5 4-1.5 5.5 0s1.5 4 0 5.5L12 18.5l-6.5-6.5c-1.5-1.5-1.5-4 0-5.5z" />
            <path d="M12 7v4M10 9h4" />
          </svg>
        ),
      },
      {
        value: "energy",
        label: "MAI MULTA ENERGIE",
        description: "Vreau sa ma simt viu si plin de viata",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        ),
      },
      {
        value: "health",
        label: "SANATATE GENERALA",
        description: "Vreau un stil de viata sanatos si echilibrat",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "time",
    title: "CAT TIMP AI",
    titleAccent: "SAPTAMANAL?",
    subtitle: "Fii sincer - planul tau va fi adaptat la programul real",
    options: [
      {
        value: "under2",
        label: "SUB 2 ORE",
        description: "Am un program foarte incarcat",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6" />
          </svg>
        ),
      },
      {
        value: "2to4",
        label: "2-4 ORE",
        description: "Pot gasi timp cateva zile pe saptamana",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l3 3" />
          </svg>
        ),
      },
      {
        value: "4to6",
        label: "4-6 ORE",
        description: "Sunt dedicat si am timp pentru transformare",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        ),
      },
      {
        value: "over6",
        label: "PESTE 6 ORE",
        description: "Fitness-ul este o prioritate majora pentru mine",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
            <path d="M16 16l2 2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "level",
    title: "CARE E NIVELUL TAU",
    titleAccent: "ACTUAL?",
    subtitle: "Nu-ti face griji, fiecare nivel are un plan potrivit",
    options: [
      {
        value: "beginner",
        label: "INCEPATOR",
        description: "Sunt nou in fitness sau am pauze mari",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        ),
      },
      {
        value: "intermediate",
        label: "INTERMEDIAR",
        description: "Am experienta dar vreau sa trec la urmatorul nivel",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        ),
      },
      {
        value: "advanced",
        label: "AVANSAT",
        description: "Antrenez constant si caut optimizare",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ),
      },
    ],
  },
];

const getRecommendation = (answers: Answer): Recommendation => {
  const { time, level } = answers;

  // Lead Magnet: Less than 2 hours OR beginners
  if (time === "under2" || level === "beginner") {
    return {
      type: "leadmagnet",
      title: "GHID GRATUIT",
      subtitle: "Primii Pasi Spre Transformare",
      description:
        "Perfect pentru tine! Am creat un ghid complet care te va ajuta sa incepi transformarea chiar de acum, adaptat pentru programul tau.",
      features: [
        "Plan de antrenament pentru acasa (20 min/zi)",
        "Ghid de nutritie simplificat",
        "Checklist zilnic pentru succes",
        "Acces la comunitatea privata",
      ],
      cta: "PRIMESTE GHIDUL GRATUIT",
    };
  }

  // 1:1 Coaching: 4+ hours, intermediate/advanced
  if ((time === "4to6" || time === "over6") && (level === "intermediate" || level === "advanced")) {
    return {
      type: "1on1",
      title: "COACHING 1:1",
      subtitle: "Transformare Premium Personalizata",
      description:
        "Esti pregatit pentru rezultate serioase. Cu coaching-ul 1:1 vei avea atentia mea completa si un plan 100% personalizat pentru obiectivele tale.",
      features: [
        "Plan de antrenament personalizat",
        "Nutritie adaptata stilului tau de viata",
        "Check-in-uri saptamanale video",
        "Suport WhatsApp 24/7",
        "Ajustari in timp real",
      ],
      cta: "APLICA PENTRU COACHING 1:1",
    };
  }

  // Group Training: 2-4 hours, any level (default)
  return {
    type: "group",
    title: "ANTRENAMENT GRUP",
    subtitle: "Comunitate & Rezultate",
    description:
      "Ideal pentru tine! Vei face parte dintr-o comunitate de barbati motivati, cu program structurat si suport constant - la un pret accesibil.",
    features: [
      "Antrenamente de grup online live",
      "Plan de nutritie ghidat",
      "Comunitate privata de suport",
      "Sesiuni Q&A saptamanale",
      "Accountability cu alti membri",
    ],
    cta: "INSCRIE-TE IN GRUP",
  };
};

export default function SurveyPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answer>({
    goal: null,
    time: null,
    level: null,
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const totalSteps = questions.length;
  const progress = ((currentStep + 1) / (totalSteps + 1)) * 100;

  const handleSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));

    setIsTransitioning(true);

    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setShowResult(true);
      }
      setIsTransitioning(false);
    }, 400);
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
    } else if (currentStep > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Form submitted:", { answers, formData });
    setFormSubmitted(true);
  };

  const recommendation = getRecommendation(answers);
  const currentQuestion = questions[currentStep];

  return (
    <div className="survey-page">
      {/* Background Effects */}
      <div className="survey-bg-glow" />
      <div className="survey-bg-grid" />

      {/* Header */}
      <header className="survey-header">
        <Link href="/" className="survey-logo">
          SILVIU <span>BAROSANU</span>
        </Link>
        {(currentStep > 0 || showResult) && !formSubmitted && (
          <button className="survey-back" onClick={handleBack}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Inapoi
          </button>
        )}
      </header>

      {/* Progress Bar */}
      {!formSubmitted && (
        <div className="survey-progress">
          <div className="survey-progress-bar" style={{ width: `${showResult ? 100 : progress}%` }} />
          <div className="survey-progress-text">
            {showResult ? "REZULTAT" : `PASUL ${currentStep + 1} DIN ${totalSteps}`}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="survey-main">
        {!showResult && !formSubmitted && (
          <div className={`survey-question ${isTransitioning ? "transitioning" : ""}`}>
            <div className="survey-question-header">
              <h1>
                {currentQuestion.title} <span className="accent">{currentQuestion.titleAccent}</span>
              </h1>
              <p>{currentQuestion.subtitle}</p>
            </div>

            <div className="survey-options">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={option.value}
                  className={`survey-option ${answers[currentQuestion.id as keyof Answer] === option.value ? "selected" : ""}`}
                  onClick={() => handleSelect(currentQuestion.id, option.value)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="survey-option-icon">{option.icon}</div>
                  <div className="survey-option-content">
                    <h3>{option.label}</h3>
                    <p>{option.description}</p>
                  </div>
                  <div className="survey-option-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {showResult && !formSubmitted && (
          <div className={`survey-result ${isTransitioning ? "transitioning" : ""}`}>
            <div className="survey-result-badge">
              <span>RECOMANDAREA TA</span>
            </div>

            <div className="survey-result-card">
              <div className="survey-result-type">{recommendation.type === "1on1" ? "PREMIUM" : recommendation.type === "group" ? "POPULAR" : "START"}</div>
              <h1>{recommendation.title}</h1>
              <h2>{recommendation.subtitle}</h2>
              <p>{recommendation.description}</p>

              <ul className="survey-result-features">
                {recommendation.features.map((feature, index) => (
                  <li key={index} style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="survey-form-container">
              <h3>COMPLETEAZA DATELE PENTRU A FI CONTACTAT</h3>
              <form onSubmit={handleFormSubmit} className="survey-form">
                <div className="survey-form-row">
                  <div className="survey-form-group">
                    <label htmlFor="name">Nume Complet *</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Introdu numele tau"
                    />
                  </div>
                  <div className="survey-form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@exemplu.ro"
                    />
                  </div>
                </div>
                <div className="survey-form-row">
                  <div className="survey-form-group">
                    <label htmlFor="phone">Telefon *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="07XX XXX XXX"
                    />
                  </div>
                </div>
                <div className="survey-form-group full">
                  <label htmlFor="message">Mesaj (optional)</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Spune-mi mai multe despre obiectivele tale..."
                    rows={3}
                  />
                </div>
                <button type="submit" className="survey-submit">
                  {recommendation.cta}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        )}

        {formSubmitted && (
          <div className="survey-success">
            <div className="survey-success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22,4 12,14.01 9,11.01" />
              </svg>
            </div>
            <h1>
              FELICITARI, <span className="accent">{formData.name.split(" ")[0].toUpperCase()}!</span>
            </h1>
            <p>Cererea ta a fost trimisa cu succes. Te voi contacta in urmatoarele 24 de ore pentru a discuta despre transformarea ta.</p>
            <Link href="/" className="survey-home-btn">
              Inapoi la Pagina Principala
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </main>

      <style jsx>{`
        .survey-page {
          min-height: 100vh;
          background: var(--black);
          position: relative;
          overflow: hidden;
        }

        .survey-bg-glow {
          position: fixed;
          top: -50%;
          right: -30%;
          width: 100%;
          height: 200%;
          background: radial-gradient(ellipse at center, var(--red-glow) 0%, transparent 50%);
          opacity: 0.5;
          pointer-events: none;
          animation: pulseGlow 8s ease-in-out infinite;
        }

        .survey-bg-grid {
          position: fixed;
          inset: 0;
          background-image: linear-gradient(var(--gray) 1px, transparent 1px),
            linear-gradient(90deg, var(--gray) 1px, transparent 1px);
          background-size: 60px 60px;
          opacity: 0.03;
          pointer-events: none;
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }

        /* Header */
        .survey-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 100;
          background: linear-gradient(to bottom, var(--black) 0%, transparent 100%);
        }

        .survey-logo {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.5rem;
          color: var(--white);
          text-decoration: none;
          letter-spacing: 0.05em;
        }

        .survey-logo span {
          color: var(--red);
        }

        .survey-back {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: var(--gray-light);
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 0.875rem;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .survey-back:hover {
          color: var(--white);
        }

        .survey-back svg {
          width: 20px;
          height: 20px;
        }

        /* Progress */
        .survey-progress {
          position: fixed;
          top: 80px;
          left: 50%;
          transform: translateX(-50%);
          width: min(400px, 90%);
          z-index: 100;
        }

        .survey-progress-bar {
          height: 3px;
          background: var(--red);
          border-radius: 3px;
          transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 0 20px var(--red-glow);
        }

        .survey-progress-text {
          text-align: center;
          margin-top: 0.75rem;
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.2em;
          color: var(--gray-light);
        }

        /* Main */
        .survey-main {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8rem 1.5rem 4rem;
          position: relative;
          z-index: 1;
        }

        /* Question */
        .survey-question {
          max-width: 800px;
          width: 100%;
          animation: fadeInUp 0.6s ease-out;
        }

        .survey-question.transitioning {
          animation: fadeOutUp 0.4s ease-in forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeOutUp {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-30px);
          }
        }

        .survey-question-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .survey-question-header h1 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: clamp(2.5rem, 6vw, 4rem);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .survey-question-header p {
          color: var(--gray-light);
          font-size: 1.125rem;
        }

        /* Options */
        .survey-options {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .survey-option {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem 2rem;
          background: var(--dark);
          border: 1px solid var(--gray);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: fadeInUp 0.6s ease-out backwards;
          text-align: left;
          width: 100%;
        }

        .survey-option:hover {
          border-color: var(--red);
          transform: translateX(10px);
          box-shadow: -5px 0 30px var(--red-glow);
        }

        .survey-option.selected {
          border-color: var(--red);
          background: linear-gradient(135deg, var(--gray-dark) 0%, var(--dark) 100%);
        }

        .survey-option-icon {
          width: 50px;
          height: 50px;
          background: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .survey-option:hover .survey-option-icon {
          background: var(--red);
        }

        .survey-option-icon svg {
          width: 24px;
          height: 24px;
          stroke: var(--red);
          transition: stroke 0.3s ease;
        }

        .survey-option:hover .survey-option-icon svg {
          stroke: var(--white);
        }

        .survey-option-content {
          flex: 1;
        }

        .survey-option-content h3 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.5rem;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }

        .survey-option-content p {
          color: var(--gray-light);
          font-size: 0.9375rem;
        }

        .survey-option-arrow {
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
        }

        .survey-option:hover .survey-option-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .survey-option-arrow svg {
          width: 24px;
          height: 24px;
          stroke: var(--red);
        }

        /* Result */
        .survey-result {
          max-width: 700px;
          width: 100%;
          animation: fadeInUp 0.6s ease-out;
        }

        .survey-result.transitioning {
          animation: fadeOutUp 0.4s ease-in forwards;
        }

        .survey-result-badge {
          text-align: center;
          margin-bottom: 2rem;
        }

        .survey-result-badge span {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: var(--gray);
          color: var(--red);
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.2em;
          border-left: 3px solid var(--red);
        }

        .survey-result-card {
          background: var(--dark);
          padding: 3rem;
          position: relative;
          margin-bottom: 3rem;
          border: 1px solid var(--gray);
        }

        .survey-result-card::before {
          content: '';
          position: absolute;
          top: -5px;
          right: -5px;
          bottom: 5px;
          left: 5px;
          border: 1px solid var(--red);
          pointer-events: none;
        }

        .survey-result-type {
          position: absolute;
          top: -12px;
          right: 2rem;
          padding: 0.25rem 1rem;
          background: var(--red);
          color: var(--white);
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.1em;
        }

        .survey-result-card h1 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: clamp(2.5rem, 6vw, 4rem);
          color: var(--red);
          margin-bottom: 0.5rem;
        }

        .survey-result-card h2 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.5rem;
          color: var(--white);
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
        }

        .survey-result-card > p {
          color: var(--gray-light);
          font-size: 1.0625rem;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .survey-result-features {
          list-style: none;
        }

        .survey-result-features li {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--gray);
          animation: fadeInUp 0.5s ease-out backwards;
        }

        .survey-result-features li:last-child {
          border-bottom: none;
        }

        .survey-result-features svg {
          width: 20px;
          height: 20px;
          stroke: var(--red);
          flex-shrink: 0;
        }

        /* Form */
        .survey-form-container {
          background: var(--gray-dark);
          padding: 2.5rem;
        }

        .survey-form-container h3 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.25rem;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .survey-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .survey-form-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        .survey-form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .survey-form-group.full {
          grid-column: 1 / -1;
        }

        .survey-form-group label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--gray-light);
        }

        .survey-form-group input,
        .survey-form-group textarea {
          padding: 1rem;
          background: var(--dark);
          border: 1px solid var(--gray);
          color: var(--white);
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .survey-form-group input:focus,
        .survey-form-group textarea:focus {
          outline: none;
          border-color: var(--red);
        }

        .survey-form-group input::placeholder,
        .survey-form-group textarea::placeholder {
          color: var(--gray-light);
        }

        .survey-form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .survey-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 1.25rem 2.5rem;
          background: var(--red);
          color: var(--white);
          border: none;
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.25rem;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 0 40px var(--red-glow);
          margin-top: 0.5rem;
        }

        .survey-submit:hover {
          background: var(--red-dark);
          transform: translateY(-2px);
          box-shadow: 0 10px 60px var(--red-glow);
        }

        .survey-submit svg {
          width: 20px;
          height: 20px;
        }

        /* Success */
        .survey-success {
          text-align: center;
          max-width: 600px;
          animation: fadeInUp 0.6s ease-out;
        }

        .survey-success-icon {
          width: 100px;
          height: 100px;
          margin: 0 auto 2rem;
          background: var(--red);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: scaleIn 0.5s ease-out;
        }

        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .survey-success-icon svg {
          width: 50px;
          height: 50px;
          stroke: var(--white);
        }

        .survey-success h1 {
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          margin-bottom: 1.5rem;
        }

        .survey-success p {
          color: var(--gray-light);
          font-size: 1.125rem;
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }

        .survey-home-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          background: transparent;
          color: var(--white);
          border: 2px solid var(--white);
          font-family: var(--font-bebas), 'Bebas Neue', sans-serif;
          font-size: 1.125rem;
          letter-spacing: 0.1em;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .survey-home-btn:hover {
          background: var(--white);
          color: var(--black);
        }

        .survey-home-btn svg {
          width: 20px;
          height: 20px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .survey-header {
            padding: 1rem;
          }

          .survey-main {
            padding: 7rem 1rem 2rem;
          }

          .survey-option {
            padding: 1.25rem;
            gap: 1rem;
          }

          .survey-option-icon {
            width: 40px;
            height: 40px;
          }

          .survey-option-icon svg {
            width: 20px;
            height: 20px;
          }

          .survey-option-content h3 {
            font-size: 1.25rem;
          }

          .survey-option-content p {
            font-size: 0.8125rem;
          }

          .survey-result-card {
            padding: 2rem 1.5rem;
          }

          .survey-form-container {
            padding: 1.5rem;
          }

          .survey-form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
