import { motion } from 'framer-motion';
import { MapPin, Briefcase, Code2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

export default function About() {
  const { language } = useLanguage();

  const content = {
    title: language === 'ar' ? 'عني' : 'About Me',
    heading: language === 'ar' ? 'شغف بالأداء والتميز' : 'Driven by Passion & Performance',
    desc: language === 'ar' 
      ? 'أنا <strong>إسراء النبراوي</strong>، مطورة ويب شغوفة ببناء تطبيقات قابلة للتطوير. مع أكثر من <strong>590+ ساعة</strong> من التدريب المكثف، أتخصص في <strong>MERN stack</strong> و <strong>ASP.NET Core</strong>، وأبني واجهات برمجة تطبيقات RESTful عالية الأداء وحلولاً قابلة للصيانة.'
      : 'I am <strong>Esraa Elnabarawy</strong>, a Junior Full Stack Developer fueled by a deep passion for crafting clean, scalable web applications. With over <strong>590+ hours</strong> of intensive full-stack training, I specialize in the <strong>MERN stack</strong> and <strong>ASP.NET Core</strong>, building high-performance RESTful APIs and maintainable, modern solutions.',
    desc2: language === 'ar'
      ? 'تتضمن رحلتي خبرة عملية في قواعد البيانات، وإدارة الحالة في واجهات الويب الحديثة، ونشر تطبيقات قوية توفر تجارب مستخدم سلسة.'
      : 'My journey goes beyond code: I bring hands-on expertise in database architectures, modern frontend state management, and deploying resilient applications that deliver seamless user experiences.',
    projects: language === 'ar' ? 'المشاريع: 3+' : 'Projects: 3+',
    location: language === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt',
    availability: language === 'ar' ? 'متاح للعمل' : 'Open to Work',
    trainingHours: language === 'ar' ? 'ساعات تدريب' : 'Training Hours',
    techStack: language === 'ar' 
      ? '<strong>التقنيات:</strong> React، Node.js، Express، MongoDB، ASP.NET Core، SQL Server، Tailwind، TypeScript'
      : '<strong>Tech stack:</strong> React, Node.js, Express, MongoDB, ASP.NET Core, SQL Server, Tailwind, TypeScript'
  };

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="about-header"
        >
          
          <h2 className="about-title-main">{content.title}</h2>
        </motion.div>

        <div className="about-grid">
          {/* Left Side: Animated Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-image-wrapper"
          >
            <div className="about-icon-container hover-glow">
              <div className="about-icon-glow"></div>
              <div className="about-icon-inner">
                <Code2 size={80} className="about-icon-code" />
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: language === 'ar' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="about-content"
          >
            <h3 className="about-heading">{content.heading}</h3>
            
            <p className="about-text" dangerouslySetInnerHTML={{ __html: content.desc }} />
            
            <p className="about-text">{content.desc2}</p>

          
            {/* Stats Row */}
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-number">590+</span>
                <span className="stat-label">{content.trainingHours}</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">{language === 'ar' ? 'مشاريع حية' : 'Live Projects'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">{language === 'ar' ? 'جودة الكود' : 'Code Quality'}</span>
              </div>
            </div>

            <div className="divider-light"></div>
            
            <p className="about-text" style={{ fontSize: '0.9rem', marginTop: '0' }} dangerouslySetInnerHTML={{ __html: content.techStack }} />
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}