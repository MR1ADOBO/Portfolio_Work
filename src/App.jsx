import { useEffect } from "react";
import AntigravityBackground from "./components/AntigravityBackground";

export default function App() {
    useEffect(() => {
    const sidebar = document.querySelector("[data-sidebar]");
    const sidebarBtn = document.querySelector("[data-sidebar-btn]");

    if (sidebarBtn) {
      sidebarBtn.addEventListener("click", () => {
        sidebar.classList.toggle("active");
      });
    }

    const navButtons = document.querySelectorAll("[data-scroll]");

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-scroll");
        const section = document.getElementById(id);

        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: -999 }}>
        <AntigravityBackground />
      </div>

      <div style={{ position: "relative", zIndex: 10 }}>
        <main>
          <aside className="sidebar" data-sidebar>
            <div className="sidebar-info">
              <figure className="avatar-box">
                <img
                  src="/assets/images/my_Profile.jpg"
                  alt="my_Profile"
                  width="80"
                />
              </figure>

              <div className="info-content">
                <h1 className="name" title="SeanNichole">
                  Sean Nichole Guipo
                </h1>
              </div>

              <button className="info_more-btn" data-sidebar-btn>
                <span>Show Contacts</span>
                <ion-icon name="chevron-down"></ion-icon>
              </button>
            </div>

            <nav className="navbar">
              <ul className="navbar-list">
                <li className="navbar-item">
                  <button className="navbar-link" data-scroll="about">
                    About
                  </button>
                </li>

                <li className="navbar-item">
                  <button className="navbar-link" data-scroll="project">
                    Project
                  </button>
                </li>

                <li className="navbar-item">
                  <button className="navbar-link" data-scroll="contact">
                    Contact
                  </button>
                </li>
              </ul>
            </nav>
          </aside>

          <div className="main-content">
            <section id="about">
              <header>
                <h2 className="h2 article-title">About me</h2>
              </header>

              <section className="about-text">
                <p>
                  I'm Sean Nichole Guipo from Brgy. Tacdangan and specialize in Back-End Developing
                </p>

                <p>
                  I worked on some popular games as knock up version of the original one and thrive to learn more in the future as I progress and eventually make my own games
                </p>

              </section>
            </section>
            <section className="service">
              <h3 className="h3 service-title">What i'm doing</h3>

              <ul className="service-list">
                <li className="service-item">
                  <div className="service-icon-box">
                    <img src="/assets/images/console.icon.png" alt="design icon" width="40" />
                  </div>

                  <div className="service-content-box">
                    <h4 className="h4 service-item-title">Game development</h4>
                    <p className="service-item-text">
                      Creating a knock up version of popular Games.
                    </p>
                  </div>
                </li>

                <li className="service-item">
                  <div className="service-icon-box">
                    <img src="/assets/images/icon-app.svg" alt="mobile app icon" width="40" />
                  </div>

                  <div className="service-content-box">
                    <h4 className="h4 service-item-title">Mobile apps</h4>
                    <p className="service-item-text">
                      Professional development of applications for iOS and Android.
                    </p>
                  </div>
                </li>
              </ul>
            </section>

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

            <section className="skill">
              <h3 className="h3 skills-title">My skills</h3>

              <ul className="skills-list content-card">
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
              </ul>
            </section>

            <section id="project">
              <header>
                <h2 className="h2 article-title">Project</h2>
              </header>

              <section className="projects">
                <ul className="project-list">
                  <li className="project-item active">
                    <a href="https://awesome-todos-app-y2ia.onrender.com/">
                      <figure className="project-img">
                        <div className="project-item-icon-box">
                          <ion-icon name="eye-outline"></ion-icon>
                        </div>

                        <img
                          src="/assets/images/awesometodos.png"
                          alt="fundo"
                          loading="lazy"
                        />
                      </figure>

                      <h3 className="project-title">Awesometodos</h3>
                    </a>
                  </li>
                </ul><ul className="project-list">
                  <li className="project-item active">
                    <a href="https://mr1adobo.github.io/LOG-IN/">
                      <figure className="project-img">
                        <div className="project-item-icon-box">
                          <ion-icon name="eye-outline"></ion-icon>
                        </div>

                        <img
                          src="/assets/images/LOG-IN.png"
                          alt="fundo"
                          loading="lazy"
                        />
                      </figure>

                      <h3 className="project-title">LOG IN</h3>
                    </a>
                  </li>
                </ul>
              </section>
            </section>

            <section id="contact">
              <header>
                <h2 className="h2 article-title">Contact</h2>
              </header>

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
                    <ion-icon name="location-outline"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">Location</p>
                    <address>Brgy.Tacdangan, Cabatuan, Iloilo</address>
                  </div>
                </li>

                <li className="contact-item">
                  <div className="icon-box">
                    <ion-icon name="logo-facebook"></ion-icon>
                  </div>

                  <div className="contact-info">
                    <p className="contact-title">Facebook</p>

                    <a href="https://web.facebook.com/sean.nichole.s.guipo" className="contact-link">
                      Sean Nichole S Guipo
                    </a>
                  </div>
                </li>
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}