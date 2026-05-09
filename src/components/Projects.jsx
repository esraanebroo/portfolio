// Projects.jsx
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Projects.css';

export default function Projects() {
  const { language } = useLanguage();

  const projects = [
    {
      id: 1,
      titleEn: "Employee Management System",
      titleAr: "نظام إدارة الموظفين",
      descriptionEn: "A comprehensive system for managing employee data with CRUD operations and MVC architecture in web application",
      descriptionAr: "نظام شامل لإدارة بيانات الموظفين مع عمليات CRUD و MVC Architecture",
      tech: ["ASP.NET Core", "SQL Server", "C#", "MVC"],
      github: "https://github.com/esraanebroo/MVC_GroupOne",
      live: "",
      image: "MVC.png",
      period: "11/2024 - 05/2025"
    },
    {
      id: 2,
      titleEn: "E-Commerce API",
      titleAr: "API للتجارة الإلكترونية",
      descriptionEn: "RESTful API for e-commerce platform with authentication, product, user, and order management",
      descriptionAr: "RESTful API لمنصة تجارة إلكترونية مع المصادقة وإدارة المنتجات والمستخدمين والطلبات",
      tech: ["ASP.NET Core", "RESTful API", "SQL Server", "C#"],
      github: "https://github.com/esraanebroo/E-CommerceG01",
      live: "",
      image: "ECommerce.png",
      period: "03/2025 - 05/2025"
    },
    {
      id: 3,
      titleEn: "News Project (Digilians)",
      titleAr: "تطبيق Front-End (Digilians)",
      descriptionEn: "Real-world News project built during intensive training program using modern React practices",
      descriptionAr: "تطبيق أخبار واقعي تم بناؤه خلال البرنامج التدريبي المكثف باستخدام أحدث ممارسات React",
      tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind", "Responsive"],
      github: "https://github.com/esraanebroo",
      live: "",
      image: "newsProject.png",
      period: "2026 - Present"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="projects-header"
        >
          <span className="projects-badge">
            <Code2 size={16} />
            {language === 'ar' ? 'المشاريع' : 'Portfolio'}
          </span>
          <h2 className="projects-title">
            {language === 'ar' ? 'مشاريعي' : 'My Projects'}
          </h2>
          <p className="projects-subtitle">
            {language === 'ar'
              ? 'بعض المشاريع التي قمت بتطويرها'
              : 'Some of the projects I have developed'}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="project-card"
            >

              {/* Image area */}
              <div className="project-image-wrapper">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={language === 'ar' ? project.titleAr : project.titleEn}
                    className="project-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="project-placeholder">
                    <Code2 size={52} />
                  </div>
                )}

                {/* Period badge */}
                <div className="project-period-badge">
                  <Calendar size={10} />
                  <span>{project.period}</span>
                </div>
              </div>

              {/* Content */}
              <div className="project-content">
                <h3 className="project-title">
                  {language === 'ar' ? project.titleAr : project.titleEn}
                </h3>

                <p className="project-description">
                  {language === 'ar' ? project.descriptionAr : project.descriptionEn}
                </p>

                {/* Tech stack */}
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-tech-tag">{t}</span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn--github"
                    aria-label="View on GitHub"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--live"
                      aria-label="View live demo"
                    >
                      <ExternalLink size={16} />
                      <span>{language === 'ar' ? 'عرض مباشر' : 'Live Demo'}</span>
                    </a>
                  )}
                </div>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}