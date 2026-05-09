import { motion } from 'framer-motion';
import { 
  Code2, Server, Database, 
  Layout, GitBranch, Cloud, 
  Globe, Terminal, Braces, 
  Palette, Cpu, Wifi,
  Globe2, Languages
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Skills.css';

export default function Skills() {
  const { language } = useLanguage();

  const skills = {
    frontend: {
      icon: <Layout size={24} />,
      nameEn: 'Frontend Development',
      nameAr: 'تطوير الواجهات الأمامية',
      descriptionEn: 'Building responsive, interactive user interfaces with modern frameworks',
      descriptionAr: 'بناء واجهات مستخدم تفاعلية وسريعة الاستجابة باستخدام أحدث الأطر',
      technologies: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux', 'Context API']
    },
    backend: {
      icon: <Server size={24} />,
      nameEn: 'Backend Development',
      nameAr: 'تطوير الخلفية',
      descriptionEn: 'Creating scalable server-side applications and RESTful APIs',
      descriptionAr: 'إنشاء تطبيقات خادم قابلة للتطوير وواجهات برمجة تطبيقات RESTful',
      technologies: ['Node.js', 'Express.js', 'ASP.NET Core', 'C#', 'RESTful APIs', 'GraphQL', 'JWT', 'OAuth', 'Middleware']
    },
    database: {
      icon: <Database size={24} />,
      nameEn: 'Database',
      nameAr: 'قواعد البيانات',
      descriptionEn: 'Designing and managing efficient database structures and queries',
      descriptionAr: 'تصميم وإدارة هياكل واستعلامات قواعد البيانات بكفاءة',
      technologies: ['MongoDB', 'SQL Server', 'PostgreSQL', 'MySQL', 'Mongoose', 'Entity Framework', 'Prisma']
    },
    tools: {
      icon: <GitBranch size={24} />,
      nameEn: 'Tools & DevOps',
      nameAr: 'الأدوات والتطوير',
      descriptionEn: 'Streamlining development workflow with modern tools and CI/CD practices',
      descriptionAr: 'تبسيط سير العمل باستخدام الأدوات الحديثة وممارسات CI/CD',
      technologies: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Swagger', 'Jest', 'Vercel', 'Netlify']
    },
    programming: {
      icon: <Braces size={24} />,
      nameEn: 'Programming Languages',
      nameAr: 'لغات البرمجة',
      descriptionEn: 'Writing clean, efficient, and maintainable code across multiple languages',
      descriptionAr: 'كتابة كود نظيف وفعال وقابل للصيانة عبر لغات متعددة',
      technologies: ['JavaScript', 'TypeScript', 'C#', 'Python', 'SQL', 'HTML/CSS']
    },
    softSkills: {
      icon: <Globe size={24} />,
      nameEn: 'Soft Skills',
      nameAr: 'المهارات الشخصية',
      descriptionEn: 'Essential professional skills for effective collaboration and delivery',
      descriptionAr: 'المهارات المهنية الأساسية للتعاون الفعال والتسليم',
      technologies: ['Problem Solving', 'Teamwork', 'Communication', 'Time Management', 'Clean Code', 'Agile']
    }
  };

  const languages = [
    { name: 'Arabic', levelEn: 'Native', levelAr: 'لغة أم', flag: '🇪🇬' },
    { name: 'English', levelEn: 'Proficient (C1)', levelAr: 'متمكن (C1)', flag: '🇬🇧' }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="skills-header"
        >
          <span className="projects-badge">
            <Code2 size={16} />
            {language === 'ar' ? 'المهارات التقنية' : 'Technical Skills'}
          </span>
          <h2 className="skills-title">
            {language === 'ar' ? 'مهاراتي التقنية' : 'My Technical Skills'}
          </h2>
          <p className="skills-subtitle">
            {language === 'ar'
              ? 'التقنيات والأدوات التي أستخدمها لبناء تطبيقات مميزة'
              : 'Technologies and tools I use to build amazing applications'}
          </p>
        </motion.div>

        <div className="skills-grid">
          {Object.entries(skills).map(([key, category], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="skills-category"
            >
              <div className="skills-category-header">
                <div className="skills-category-icon">
                  {category.icon}
                </div>
                <div className="skills-category-title-wrapper">
                  <h3 className="skills-category-title">
                    {language === 'ar' ? category.nameAr : category.nameEn}
                  </h3>
                  <p className="skills-category-description">
                    {language === 'ar' ? category.descriptionAr : category.descriptionEn}
                  </p>
                </div>
              </div>
              
              <div className="skills-list">
                {category.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    className="skills-tech-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (techIndex * 0.02) }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages Section
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="languages-section"
        >
          <div className="languages-header">
            <div className="languages-icon">
              <Languages size={24} />
            </div>
            <h3 className="languages-title">
              {language === 'ar' ? 'اللغات' : 'Languages'}
            </h3>
          </div>
          
         
        </motion.div> */}
      </div>
    </section>
  );
}