import { useState } from "react";
import AuroraBackground from "./components/AuroraBackground";
import BorderGlow from "./components/BorderGlow";

export default function App() {
  const [activePage, setActivePage] = useState("about");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <AuroraBackground />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <main>
          <BorderGlow
            as="aside"
            className={`sidebar ${isSidebarOpen ? "active" : ""}`}
            data-sidebar
          >
            <div className="sidebar-info">
              <figure className="avatar-box">
                <img
                  src="/assets/images/pf_work.png"
                  alt="Sean Nichole Guipo"
                  width="80"
                />
              </figure>

              <div className="info-content">
                <h1 className="name" title="Sean Nichole Guipo">
                  Sean Nichole Guipo
                </h1>
                <p className="title">Back-End Developer</p>
              </div>

              <BorderGlow
                as="button"
                className="info_more-btn"
                data-sidebar-btn
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                aria-label="Toggle contact info"
              >
                <span>{isSidebarOpen ? "Hide Contacts" : "Show Contacts"}</span>
                <ion-icon name={isSidebarOpen ? "chevron-up" : "chevron-down"}></ion-icon>
              </BorderGlow>
            </div>

            <div className="separator"></div>

            <nav className="navbar">
              <ul className="navbar-list">
                <li className="navbar-item">
                  <BorderGlow
                    as="button"
                    className={`navbar-link ${activePage === "about" ? "active" : ""}`}
                    onClick={() => setActivePage("about")}
                  >
                    About
                  </BorderGlow>
                </li>

                <li className="navbar-item">
                  <BorderGlow
                    as="button"
                    className={`navbar-link ${activePage === "project" ? "active" : ""}`}
                    onClick={() => setActivePage("project")}
                  >
                    Project
                  </BorderGlow>
                </li>

                <li className="navbar-item">
                  <BorderGlow
                    as="button"
                    className={`navbar-link ${activePage === "contact" ? "active" : ""}`}
                    onClick={() => setActivePage("contact")}
                  >
                    Contact
                  </BorderGlow>
                </li>
              </ul>
            </nav>
          </BorderGlow>

          <div className="main-content">
            {/* ABOUT PAGE */}
            <BorderGlow
              as="article"
              className={`about ${activePage === "about" ? "active" : ""}`}
              data-page="about"
            >
              <div className="article-scroll">
              <header>
                <h2 className="h2 article-title">About me</h2>
              </header>

              <section className="about-text">
                <p>
                  I'm Sean Nichole Guipo from Brgy. Tacdangan and specialize in Back-End Developing.
                </p>
                <p>
                  I worked on some popular games as knock up versions of the original one and thrive to learn more in the future as I progress and eventually make my own games.
                </p>
              </section>

              <div className="separator"></div>

              <section className="service">
                <h3 className="h3 service-title">What I'm doing</h3>

                <ul className="service-list">
                  <BorderGlow as="li" className="service-item">
                    <div className="service-icon-box">
                      <img src="/assets/images/console.icon.png" alt="Game development icon" width="40" />
                    </div>

                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Game development</h4>
                      <p className="service-item-text">
                        Creating knock up versions of popular games.
                      </p>
                    </div>
                  </BorderGlow>

                  <BorderGlow as="li" className="service-item">
                    <div className="service-icon-box">
                      <img src="/assets/images/icon-app.svg" alt="Mobile apps icon" width="40" />
                    </div>

                    <div className="service-content-box">
                      <h4 className="h4 service-item-title">Mobile apps</h4>
                      <p className="service-item-text">
                        Professional development of applications for iOS and Android.
                      </p>
                    </div>
                  </BorderGlow>
                </ul>
              </section>

              <div className="separator"></div>

              <section className="clients">
                <h3 className="h3 clients-title">Languages</h3>

                <ul className="clients-list has-scrollbar">
                  <li className="clients-item">
                    <img src="/assets/images/Python-Logo-1.png" alt="Python" />
                  </li>

                  <li className="clients-item">
                    <img src="/assets/images/SQL2_=-Logo.png" alt="SQL" />
                  </li>

                  <li className="clients-item">
                    <img src="/assets/images/HTML-Logo.png" alt="HTML" />
                  </li>

                  <li className="clients-item">
                    <img src="/assets/images/C++3-Logo.png" alt="C++" />
                  </li>
                </ul>
              </section>

              <div className="separator"></div>

              <section className="skill">
                <h3 className="h3 skills-title">My skills</h3>

                <BorderGlow as="ul" className="skills-list content-card">
                  <li className="skills-item">
                    <div className="title-wrapper">
                      <h5 className="h5">Game Design</h5>
                      <data value="10">10%</data>
                    </div>

                    <div className="skill-progress-bg">
                      <div className="skill-progress-fill" style={{ width: "10%" }}></div>
                    </div>
                  </li>

                  <li className="skills-item">
                    <div className="title-wrapper">
                      <h5 className="h5">Game Development</h5>
                      <data value="20">20%</data>
                    </div>

                    <div className="skill-progress-bg">
                      <div className="skill-progress-fill" style={{ width: "20%" }}></div>
                    </div>
                  </li>

                  <li className="skills-item">
                    <div className="title-wrapper">
                      <h5 className="h5">Web Design</h5>
                      <data value="40">40%</data>
                    </div>

                    <div className="skill-progress-bg">
                      <div className="skill-progress-fill" style={{ width: "40%" }}></div>
                    </div>
                  </li>
                </BorderGlow>
              </section>
              </div>
            </BorderGlow>

            {/* PROJECT PAGE */}
            <BorderGlow
              as="article"
              className={`project ${activePage === "project" ? "active" : ""}`}
              data-page="project"
            >
              <div className="article-scroll">
              <header>
                <h2 className="h2 article-title">Projects</h2>
              </header>

              <div className="separator"></div>

              <section className="projects">
                <ul className="project-list">
                  <li className="project-item active">
                    <a
                      href="https://awesome-todos-app-y2ia.onrender.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BorderGlow as="figure" className="project-img">
                        <div className="project-item-icon-box">
                          <ion-icon name="eye-outline"></ion-icon>
                        </div>

                        <img
                          src="/assets/images/awesometodos.png"
                          alt="Awesometodos"
                          loading="lazy"
                        />
                      </BorderGlow>

                      <h3 className="project-title">Awesometodos</h3>
                      <p className="project-category">Web development</p>
                    </a>
                  </li>

                  <li className="project-item active">
                    <a
                      href="https://mr1adobo.github.io/LOG-IN/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BorderGlow as="figure" className="project-img">
                        <div className="project-item-icon-box">
                          <ion-icon name="eye-outline"></ion-icon>
                        </div>

                        <img
                          src="/assets/images/LOG-IN.png"
                          alt="LOG IN"
                          loading="lazy"
                        />
                      </BorderGlow>

                      <h3 className="project-title">LOG IN</h3>
                      <p className="project-category">Web application</p>
                    </a>
                  </li>
                </ul>
              </section>
              </div>
            </BorderGlow>

            {/* CONTACT PAGE */}
            <BorderGlow
              as="article"
              className={`contact ${activePage === "contact" ? "active" : ""}`}
              data-page="contact"
            >
              <div className="article-scroll">
              <header>
                <h2 className="h2 article-title">Contact</h2>
              </header>

              <div className="separator"></div>

              <ul className="contacts-list">
                <li className="contact-item">
                  <div className="icon-box">
                    <ion-icon name="mail-outline"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">Email</p>

                    <a href="mailto:seannicholeguipo@gmail.com" className="contact-link">
                      seannicholeguipo@gmail.com
                    </a>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="icon-box">
                    <ion-icon name="call-outline"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">Phone</p>

                    <a href="tel:+639665318494" className="contact-link">
                      09665318494
                    </a>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="icon-box">
                    <ion-icon name="logo-linkedin"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">LinkedIn</p>

                    <a
                      href="https://www.linkedin.com/feed/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      Sean Nichole Guipo
                    </a>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="icon-box">
                    <ion-icon name="logo-facebook"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">Facebook</p>

                    <a
                      href="https://web.facebook.com/sean.nichole.s.guipo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      Sean Nichole S Guipo
                    </a>
                  </div>
                </li>
              </ul>
              </div>
            </BorderGlow>
          </div>
        </main>
      </div>
    </div>
  );
}
