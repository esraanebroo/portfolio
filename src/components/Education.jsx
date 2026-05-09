import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Education.css';

export default function Education() {
  const { language } = useLanguage();

  const education = {
    degree: {
      titleEn: "Bachelor's Degree in Computer Science",
      titleAr: "بكالوريوس علوم الحاسب",
      university: "Zagazig University",
      location: "Cairo, Egypt",
      period: "09/2020 - 07/2024",
      grade: "Very Good - GPA: 3.35/4",
      project: "Graduation Project: AI vs AI system - Excellent Grade",
      logo: "ZagazigUniversity.png",
      certLink: "/certificates/degree.pdf"
    }
  };

  const certifications = [
    {
      nameEn: "Full-Stack Web Development",
      nameAr: "تطوير الويب Full Stack",
      provider: "Digilians Professional Track",
      period: "2026 - Present",
      descriptionEn: "590-hour intensive program focused on real-world applications, MERN stack, and modern web technologies",
      descriptionAr: "برنامج مكثف لمدة 590 ساعة يركز على التطبيقات الواقعية وتقنيات MERN",
      logo: "Digi.jpg",
      certLink: "/certificates/digilians.pdf"
    },
    {
      nameEn: "Back-End Development with ASP.NET",
      nameAr: "تطوير Back-End باستخدام ASP.NET",
      provider: "Self-paced & Academic",
      period: "2024 - 2025",
      descriptionEn: "Built RESTful APIs, integrated SQL Server, applied MVC architecture, and developed secure authentication systems",
      descriptionAr: "بناء واجهات برمجة تطبيقات RESTful، دمج SQL Server، تطبيق بنية MVC، وتطوير أنظمة مصادقة آمنة",
      logo: "Route.jpg",
      certLink: "/certificates/aspnet.pdf"
    }
  ];

  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="education-header"
        >
          <span className="projects-badge">
            <GraduationCap size={16} />
            {language === 'ar' ? 'التعليم والشهادات' : 'Education & Certifications'}
          </span>
          <h2 className="education-title">
            {language === 'ar' ? 'رحلتي التعليمية' : 'My Learning Journey'}
          </h2>
        </motion.div>

        {/* Degree Section with Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="education-degree"
        >
          <div className="education-degree-logo">
            <img src={education.degree.logo} alt="Zagazig University Logo" />
          </div>
          <div className="education-degree-content">
            <h3>{language === 'ar' ? education.degree.titleAr : education.degree.titleEn}</h3>
            <div className="education-degree-meta">
              <span className="meta-item">
                <MapPin size={14} /> {education.degree.university}
              </span>
              <span className="meta-item">
                <Calendar size={14} /> {education.degree.period}
              </span>
            </div>
            <p className="education-degree-grade">{education.degree.grade}</p>
            <p className="education-degree-project">{education.degree.project}</p>
            <a href={education.degree.certLink} target="_blank" className="education-cert-link" rel="noopener noreferrer">
              <span>{language === 'ar' ? 'عرض الشهادة' : 'View Certificate'}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        {/* Certifications */}
        <div className="education-certifications">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="education-cert-title"
          >
            <Award size={20} />
            <span>{language === 'ar' ? 'الشهادات والدورات' : 'Certifications & Courses'}</span>
          </motion.div>

          <div className="education-cert-grid">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="education-cert-card"
              >
                <div className="education-cert-logo">
                  <img src={cert.logo} alt={cert.provider} />
                </div>
                <div className="education-cert-content">
                  <div className="education-cert-header">
                    <h4>{language === 'ar' ? cert.nameAr : cert.nameEn}</h4>
                    <span className="education-cert-period">{cert.period}</span>
                  </div>
                  <p className="education-cert-provider">{cert.provider}</p>
                  <p className="education-cert-desc">
                    {language === 'ar' ? cert.descriptionAr : cert.descriptionEn}
                  </p>
                  <a href={cert.certLink} target="_blank" className="education-cert-link" rel="noopener noreferrer">
                    <span>{language === 'ar' ? 'عرض الشهادة' : 'View Certificate'}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}