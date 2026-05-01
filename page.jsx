"use client";
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // 1. SCROLL REVEAL ANIMATIONS
    const sections = document.querySelectorAll('section:not(.hero)');
    const cards = document.querySelectorAll('.card');
    
    sections.forEach(el => el.classList.add('reveal'));
    cards.forEach(el => el.classList.add('reveal'));

    const allRevealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            
            if (entry.target.classList.contains('skills') || entry.target.id === 'skills') {
                const progressBars = document.querySelectorAll('.progress-line span');
                progressBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
            }

            if (entry.target.classList.contains('about') || entry.target.id === 'about' || entry.target.querySelector('.stat-num')) {
                const counters = document.querySelectorAll('.stat-num');
                counters.forEach(counter => {
                    if (counter.classList.contains('counted')) return;
                    counter.classList.add('counted');
                    
                    const target = +Number(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    
                    let currentNum = 0;
                    const updateCounter = () => {
                        currentNum += increment;
                        if (currentNum < target) {
                            counter.innerText = Math.ceil(currentNum);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
            }

            observer.unobserve(entry.target);
        });
    }, revealOptions);

    allRevealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 2. PROJECT FILTERING
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

  }, []);

  return (
    <>
      <div className="bg-grid"></div>

      {/* Navigation */}
      <header className="header">
          <nav className="navbar">
              <a href="#" className="logo">Abhijeet<span>.</span></a>
              <ul className="nav-links">
                  <li><a href="#about">About</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#resume">Experience</a></li>
                  <li><a href="#contact">Contact</a></li>
              </ul>
              <div className="nav-controls">
                  <button id="theme-toggle" aria-label="Toggle Theme">
                      <i className="fas fa-sun"></i>
                  </button>
                  <div className="hamburger">
                      <span className="bar"></span>
                      <span className="bar"></span>
                      <span className="bar"></span>
                  </div>
              </div>
          </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero section">
          <div className="hero-content reveal">
              <h2 className="greeting">AI Engineer</h2>
              <h1 className="name">Abhijeet Dhage</h1>
              <p className="hero-desc">Third Year Computer Engineering student passionate about building scalable software, innovative applications, and exploring Artificial Intelligence.</p>
              <div className="hero-cta">
                  <a href="#projects" className="btn btn-primary">View My Work</a>
                  <a href="#contact" className="btn btn-outline">Get in Touch</a>
              </div>
          </div>
          <div className="hero-image reveal">
              <div className="img-wrapper">
                  <img src="assets/images/profile.png" alt="Abhijeet Dhage" />
              </div>
          </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section">
          <h2 className="section-title reveal">About <span>Me</span></h2>
          <div className="about-container reveal">
              <div className="about-text card">
                  <p>Currently studying in my Third Year of Computer Engineering, I thrive at the intersection of logic and creativity. My passion for software development drives me to build solutions that are not only functional but also highly optimized and user-centric.</p>
                  <p>With a strong foundation in Java and Android development, I enjoy bringing complex ideas to life on mobile platforms. I'm constantly expanding my expertise into cloud computing and Artificial Intelligence to stay ahead of the technology curve.</p>
                  <p>I possess a relentless problem-solving mindset. Whether debugging a complex application or architecting a system from scratch, I approach challenges with a structured, analytical perspective.</p>
                  <div className="stats">
                      <div className="stat-item">
                          <span className="stat-num" data-target="15">0</span>+
                          <span className="stat-text">Projects Completed</span>
                      </div>
                      <div className="stat-item">
                          <span className="stat-num" data-target="5">0</span>
                          <span className="stat-text">Core Technologies</span>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills section">
          <h2 className="section-title reveal">Technical <span>Skills</span></h2>
          <div className="skills-container reveal">
              <div className="skill-category card">
                  <h3>Languages</h3>
                  <div className="skill-bar">
                      <div className="skill-info">
                          <span>Java</span>
                          <span>90%</span>
                      </div>
                      <div className="progress-line"><span data-width="90%"></span></div>
                  </div>
                  <div className="skill-bar">
                      <div className="skill-info">
                          <span>JavaScript / HTML / CSS</span>
                          <span>85%</span>
                      </div>
                      <div className="progress-line"><span data-width="85%"></span></div>
                  </div>
                  <div className="skill-bar">
                      <div className="skill-info">
                          <span>Python</span>
                          <span>80%</span>
                      </div>
                      <div className="progress-line"><span data-width="80%"></span></div>
                  </div>
                  <div className="skill-bar">
                      <div className="skill-info">
                          <span>SQL</span>
                          <span>80%</span>
                      </div>
                      <div className="progress-line"><span data-width="80%"></span></div>
                  </div>
                  <div className="skill-bar">
                      <div className="skill-info">
                          <span>C++</span>
                          <span>75%</span>
                      </div>
                      <div className="progress-line"><span data-width="75%"></span></div>
                  </div>
              </div>

              <div className="skill-category card">
                  <h3>Technologies & Tools</h3>
                  <div className="tech-tags">
                      <span className="tag"><i className="fab fa-android"></i> Android Studio</span>
                      <span className="tag"><i className="fas fa-fire"></i> Firebase</span>
                      <span className="tag"><i className="fas fa-database"></i> MySQL</span>
                      <span className="tag"><i className="fab fa-git-alt"></i> Git & GitHub</span>
                      <span className="tag"><i className="fas className="></i> Cloud Computing</span>
                      <span className="tag"><i className="fas fa-brain"></i> Machine Learning Basics</span>
                      <span className="tag"><i className="fas fa-code"></i> VS Code</span>
                  </div>
              </div>
          </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects section">
          <h2 className="section-title reveal">Featured <span>Projects</span></h2>
          
          <div className="project-filter reveal">
              <button className="filter-btn active" data-filter="all">All</button>
              <button className="filter-btn" data-filter="ai">AI & Machine Learning</button>
              <button className="filter-btn" data-filter="android">Android</button>
              <button className="filter-btn" data-filter="software">Software</button>
              <button className="filter-btn" data-filter="web">Web</button>
          </div>

          <div className="projects-grid reveal">
              <div className="project-card card" data-category="android">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-receipt fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>GST Billing App</h3>
                      <p>A robust Android application for generating accurate GST invoices on the go. Features local database storage, offline capabilities, and instant PDF receipt generation.</p>
                      <div className="project-tech">
                          <span>Android</span>
                          <span>Java</span>
                          <span>SQLite</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="android">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-calculator fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Student Mark Calculator</h3>
                      <p>A utility application designed for university students to efficiently calculate SGPA/CGPA and forecast required marks for target academic grades.</p>
                      <div className="project-tech">
                          <span>Android Studio</span>
                          <span>Java</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="software">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-dice fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Snake and Ladder Game</h3>
                      <p>A digital implementation of the classic board game, featuring interactive graphics, an algorithmic dice system, and multi-player turn-based logic.</p>
                      <div className="project-tech">
                          <span>Python</span>
                          <span>Pygame</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="web">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-university fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Online Banking System</h3>
                      <p>A secure web platform simulating core banking operations, including encrypted money transfers, real-time balance inquiry, and detailed transaction history logs.</p>
                      <div className="project-tech">
                          <span>Java EE</span>
                          <span>MySQL</span>
                          <span>JSP/Servlets</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="ai">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-robot fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Agentic AI System</h3>
                      <p>An advanced artificial intelligence system designed to autonomously perform tasks, make decisions, and achieve goals using modern LLM architectures.</p>
                      <div className="project-tech">
                          <span>Python</span>
                          <span>LLMs</span>
                          <span>Agentic Workflows</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="ai">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-microchip fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Nvidia NIM Integration</h3>
                      <p>A project leveraging Nvidia NIM (Nvidia Inference Microservices) to deploy and scale AI models efficiently in production environments.</p>
                      <div className="project-tech">
                          <span>Nvidia NIM</span>
                          <span>Python</span>
                          <span>Docker</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="ai">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-microphone-alt fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Jarvis AI Assistant</h3>
                      <p>A personalized voice-activated AI assistant capable of handling desktop tasks, retrieving information, and interacting naturally with the user.</p>
                      <div className="project-tech">
                          <span>Python</span>
                          <span>Speech Recognition</span>
                          <span>NLP</span>
                      </div>
                  </div>
              </div>

              <div className="project-card card" data-category="ai">
                  <div className="project-content">
                      <div className="project-header">
                          <i className="fas fa-chart-line fa-2x text-accent"></i>
                          <a href="#" aria-label="GitHub Link"><i className="fab fa-github"></i></a>
                      </div>
                      <h3>Tata Steel Stock Predictor</h3>
                      <p>A robust machine learning model designed to forecast Tata Steel stock prices based on historical financial data and market trends.</p>
                      <div className="project-tech">
                          <span>Jupyter</span>
                          <span>Pandas</span>
                          <span>Scikit-Learn</span>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Education & Resume Section */}
      <section id="resume" className="resume section">
          <h2 className="section-title reveal">Education & <span>Certifications</span></h2>
          
          <div className="resume-container reveal">
              <div className="timeline card">
                  <h3 className="timeline-title">Academic Background</h3>
                  
                  <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-date">Third Year</div>
                      <h4>B.E. Computer Engineering</h4>
                      <p>Currently studying core computer science algorithms, software engineering principles, and engaged in hands-on practical application development.</p>
                  </div>
              </div>

              <div className="timeline card">
                  <h3 className="timeline-title">Professional Certifications</h3>
                  
                  <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <h4>AI & Machine Learning Foundations</h4>
                      <p>Comprehensive study of neural networks, data preprocessing techniques, and predictive modeling algorithms.</p>
                  </div>
                  
                  <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <h4>Cloud Computing Basics</h4>
                      <p>Fundamental understanding of deployment architectures, scalable infrastructure, and modern cloud service providers.</p>
                  </div>
              </div>
          </div>

          <div className="resume-download reveal">
              <a href="assets/resume/cv.pdf" className="btn btn-primary btn-large" download="Abhijeet_Dhage_Resume.pdf">
                  <i className="fas fa-file-pdf"></i> Download Resume
              </a>
          </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
          <h2 className="section-title reveal">Let's <span>Connect</span></h2>
          <div className="contact-container reveal">
              <div className="contact-info card">
                  <h3>Contact Information</h3>
                  <p>I am actively seeking internship opportunities, freelance projects, and professional collaborations.</p>
                  
                  <div className="info-item">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>Maharashtra, India</span>
                  </div>
                  <div className="info-item">
                      <i className="fas fa-envelope"></i>
                      <a href="mailto:contact@abhijeetdhage.com">contact@abhijeetdhage.com</a>
                  </div>
                  
                  <div className="social-links">
                      <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                      <a href="#" aria-label="GitHub"><i className="fab fa-github"></i></a>
                      <a href="#" aria-label="Twitter"><i className="fa-brands fa-x-twitter"></i></a>
                  </div>
              </div>

              <div className="contact-form card">
                  <form id="contactForm">
                      <div className="form-group">
                          <label htmlFor="name">Name</label>
                          <input type="text" id="name" placeholder="John Doe" required />
                      </div>
                      <div className="form-group">
                          <label htmlFor="email">Email</label>
                          <input type="email" id="email" placeholder="john@example.com" required />
                      </div>
                      <div className="form-group">
                          <label htmlFor="message">Message</label>
                          <textarea id="message" rows="4" placeholder="How can we work together?" required></textarea>
                      </div>
                      <button type="submit" className="btn btn-primary w-100">Send Message</button>
                  </form>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer>
          <div className="footer-content">
              <p>&copy; 2026 Abhijeet Dhage. All Rights Reserved.</p>
          </div>
      </footer>
    </>
  );
}
