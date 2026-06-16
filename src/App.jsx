import { useState } from 'react';
import { motion } from 'framer-motion';
// Projeler için ExternalLink (Dış Bağlantı), Kamyon, Çanta, Palet ve Dashboard ikonları eklendi
import { Mail, MapPin, Phone, ChevronRight, ChevronLeft, Globe, Terminal, Database, Layers, ExternalLink, Briefcase, Truck, Palette, LayoutDashboard } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './App.css';
import ParticlesBackground from './ParticlesBackground';

function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => setCurrentPage((prev) => prev + 1);
  const prevPage = () => setCurrentPage((prev) => prev - 1);

  return (
    <div className="app-container">
      <ParticlesBackground />
      
      {/* Sol Ok (Geri) */}
      {currentPage > 0 && (
        <button className="nav-btn prev-btn" onClick={prevPage}>
          <ChevronLeft size={40} />
        </button>
      )}
      {/* Sağ Ok (İleri) - GÜNCELLEME: Sınır 4 sayfa olduğu için "3" yapıldı */}
      {currentPage < 3 && ( 
        <button className="nav-btn next-btn" onClick={nextPage}>
          <ChevronRight size={40} />
        </button>
      )}

      <motion.div
        className="slider-container"
        animate={{ x: `-${currentPage * 100}vw` }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
      >
        {/* ================= 1. SAYFA: GİRİŞ ================= */}
        <div className="page intro-page">
          <div className="intro-text">
            <p className="eyebrow">Merhaba;</p>
            <h1 className="name">
              Ben <span className="highlight">Emirhan</span>.
            </h1>
            <h2>Yazılım Geliştirici</h2>
            <p className="desc">
              Fikirleri koda dökmeyi, çalışan ve gerçekten işe yarayan
              ürünler ortaya çıkarmayı seviyorum. Yeni teknolojileri
              denemekten ve sürekli bir şeyler öğrenmekten keyif alıyorum.
            </p>
            <p className="hint" onClick={nextPage} style={{ cursor: 'pointer' }}>
              Neler yaptığıma göz atmak için sağa tıkla →
            </p>
          </div>
        </div>

        {/* ================= 2. SAYFA: HAKKIMDA ================= */}
        <div className="page about-page">
          <div className="about-content">
            <h2 className="section-title">
              <span className={`typing-text ${currentPage === 1 ? 'active-typing' : ''}`}>
                Hakkımda
              </span>
              <span className="terminal-cursor"></span>
            </h2>
            
            <div className="about-grid">
              <div className="about-text-box">
                <p>
                  <strong>İstanbul Kent Üniversitesi Bilgisayar Programcılığı</strong> mezunuyum. Yazılıma olan ilgim, bir tasarımı kodla çalışan bir ürüne dönüştürmenin verdiği heyecanla başladı. Bu süreçte HTML, CSS, JavaScript ve React kullanarak freelance frontend projelerinde deneyim kazandım.
                </p>
                <p>
                  Şu anda frontend geliştirmeye odaklanırken, backend tarafında da kendimi geliştirerek full-stack bir bakış açısı kazanmaya çalışıyorum. Yeni teknolojiler öğrenmeyi, pratik yapmayı ve ekip içinde problem çözerek üretmeyi seviyorum.
                </p>
              </div>

              <div className="about-info-box">
                <div className="info-item">
                  <MapPin className="info-icon" />
                  <span>İstanbul, Üsküdar</span>
                </div>
                <div className="info-item">
                  <Phone className="info-icon" />
                  <span>0533 162 05 53</span>
                </div>

                <div className="social-buttons">
                  <a href="mailto:5emir3han@gmail.com" className="social-btn mail">
                    <Mail size={22} /> <span>E-Posta</span>
                  </a>
                  <a href="https://www.linkedin.com/in/emirhan-güçlü" target="_blank" rel="noreferrer" className="social-btn linkedin">
                    <FaLinkedin size={22} /> <span>LinkedIn</span>
                  </a>
                  <a href="https://github.com/Emirhan-RZ" target="_blank" rel="noreferrer" className="social-btn github">
                    <FaGithub size={22} /> <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 3. SAYFA: YETENEKLER ================= */}
        <div className="page skills-page">
          <div className="skills-content">
            <h2 className="skills-main-title">Yetenekler</h2>
            <div className="skills-grid">
              <div className="skills-card">
                <div className="card-header">
                  <Globe className="card-icon" />
                  <h3>Web Geliştirme</h3>
                </div>
                <ul className="skills-list">
                  <li>HTML / CSS / JS</li>
                  <li>React</li>
                  <li>Node.js</li>
                </ul>
              </div>
              <div className="skills-card">
                <div className="card-header">
                  <Terminal className="card-icon" />
                  <h3>Programlama</h3>
                </div>
                <ul className="skills-list">
                  <li>Python</li>
                  <li>C / C++ / C#</li>
                </ul>
              </div>
              <div className="skills-card">
                <div className="card-header">
                  <Database className="card-icon" />
                  <h3>Veritabanı</h3>
                </div>
                <ul className="skills-list">
                  <li>SQL</li>
                  <li>PHP</li>
                </ul>
              </div>
              <div className="skills-card">
                <div className="card-header">
                  <Layers className="card-icon" />
                  <h3>Oyun & Diğer</h3>
                </div>
                <ul className="skills-list">
                  <li>Flutter (Dart)</li>
                  <li>Figma</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 4. SAYFA: PROJELER ================= */}
        <div className="page projects-page">
          <div className="projects-content">
            {/* O şık 3D ateşli başlığı burada da kullandık */}
            <h2 className="skills-main-title">Projelerim</h2>
            
            <div className="projects-grid">
              
              {/* PROJE 1: USTA GÜMRÜK */}
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon"><Briefcase size={28} /></div>
                  <a href="https://www.ustagumruk.com/" target="_blank" rel="noreferrer" className="project-link">
                    <ExternalLink size={24} />
                  </a>
                </div>
                <h3>Usta Gümrük Müşavirliği</h3>
                <p>Gümrük ve dış ticaret süreçleri için tasarlanmış, performansı yüksek kurumsal web arayüzü (Canlı Proje).</p>
                <div className="project-tags">
                  <span>React</span>
                  <span>HTML/CSS</span>
                  <span>Kurumsal</span>
                </div>
              </div>

              {/* PROJE 2: USTA LOJİSTİK */}
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon"><Truck size={28} /></div>
                  <a href="https://www.ustalojistik.com/" target="_blank" rel="noreferrer" className="project-link">
                    <ExternalLink size={24} />
                  </a>
                </div>
                <h3>Usta Lojistik</h3>
                <p>Lojistik ve taşımacılık operasyonlarını yansıtan, mobil uyumlu ve dinamik kurumsal tanıtım platformu.</p>
                <div className="project-tags">
                  <span>Frontend</span>
                  <span>Responsive</span>
                  <span>UI/UX</span>
                </div>
              </div>

              {/* PROJE 3: YS PARTNER STUDIO */}
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon"><Palette size={28} /></div>
                  <a href="https://yspartnerstudio.com/" target="_blank" rel="noreferrer" className="project-link">
                    <ExternalLink size={24} />
                  </a>
                </div>
                <h3>YS Partner Studio</h3>
                <p>Modern tasarım hatlarına sahip, yaratıcı çözümler sunan bir dijital stüdyo için geliştirilmiş vitrin sitesi.</p>
                <div className="project-tags">
                  <span>Web Tasarım</span>
                  <span>JavaScript</span>
                  <span>Animasyon</span>
                </div>
              </div>

              {/* PROJE 4: TODO APP PANEL */}
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon"><LayoutDashboard size={28} /></div>
                  <a href="https://todo-app-panel.netlify.app/" target="_blank" rel="noreferrer" className="project-link">
                    <ExternalLink size={24} />
                  </a>
                </div>
                <h3>Todo App Panel</h3>
                <p>Kullanıcıların günlük görevlerini yönetebileceği, hızlı, temiz ve etkileşimli bir görev yönetim (Dashboard) paneli.</p>
                <div className="project-tags">
                  <span>React.js</span>
                  <span>Netlify</span>
                  <span>Dashboard</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}

export default App;