import React, { useEffect } from "react";
import "./App.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiMail,
  FiMic,
  FiUser,
} from "react-icons/fi";
import Footer from "./components/Footer";
import profile from "./assets/profile.png";
import resume from "./assets/resume.pdf";

const SectionHeading = ({ icon: Icon, children }) => (
  <h2 className="section-heading">
    <span className="section-heading-icon" aria-hidden="true">
      <Icon />
    </span>
    <span>{children}</span>
  </h2>
);

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);


  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div >

      {/* NAVBAR */}
      <div className="nav">

    <div className="nav-left">
  <button onClick={() => scrollTo("about")}>About</button>
  <button onClick={() => scrollTo("skills")}>Skills</button>
  <button onClick={() => scrollTo("experience")}>Experience</button>
  <button onClick={() => scrollTo("education")}>Education</button>
  <button onClick={() => scrollTo("publications")}>Publications</button>
  <button onClick={() => scrollTo("projects")}>Projects</button>
  <button onClick={() => scrollTo("certifications")}>Certifications</button>

  <button onClick={() => scrollTo("contact")}>Contact</button>
</div>
  
    <div className="nav-right">
    <a
      href={resume}
      download="S.R. Vignesh_CV.pdf"
      className="nav-download-btn"
    >
      Download Resume
    </a>
  </div>
      </div>

      {/* HERO */}
      <section className="hero" data-aos="fade-up">
        <div className="hero-container">

          <div className="hero-text">
          <h1 className="reveal">Dr. S.R. Vignesh</h1>

<p className="reveal delay-1">
  Assistant Professor | Programmer | IT Trainer
</p>

<p className="hero-sub reveal delay-2">
  Passionate about teaching programming and building real-world skills.
</p>
          </div>

          <div className="hero-image">
            <img src={profile} alt="profile" />
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section" data-aos="fade-right">
        <div className="container card">
          <SectionHeading icon={FiUser}>About Me</SectionHeading>
          <p>
      As a dedicated <strong>Computer Science educator</strong> and doctoral researcher, I am deeply passionate about demystifying complex technical ecosystems. My teaching philosophy is rooted in <strong>experiential learning</strong>—transforming theoretical abstractions into tangible, high-performance applications.
    </p>
    <p>
      In the realm of <strong>Web Application Development</strong>, I specialize in building responsive, scalable architectures using the modern stack, with a particular focus on the seamless integration of Python-driven backends and robust database management systems like SQL and MongoDB. I am committed to bridging the gap between academic research and real-world industrial innovation.
    </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section" data-aos="zoom-in">
        <div className="container card">
          <SectionHeading icon={FiCode}>Skills</SectionHeading>

          <h4>Programming</h4>
          <div className="skills">
            <span>Python</span>
            <span>Javascript</span>
            <span>C</span>
            <span>C++</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>

          <h4>Technologies</h4>
          <div className="skills">
            <span>MongoDB</span>
            <span>SQL</span>
            <span>Windows</span>
            <span>Linux</span>
            <span>VMware</span>
          </div>

          <h4>Professional</h4>
          <div className="skills">
            <span>Teaching</span>
            <span>UI/UX</span>
            <span>Problem Solving</span>
            <span>Analytical Thinking</span>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section" data-aos="fade-left">
        <div className="container">
          <SectionHeading icon={FiBriefcase}>Experience</SectionHeading>

          <div className="content-grid experience-grid">
          <div className="card">
            <h3>Assistant Professor (2023 - Present)</h3>
            <p>SRM Institute of Science and Technology</p>
            <ul>
              <li>Conducted IT training for faculty members</li>
              <li>Customized content based on learner needs</li>
              <li>Promoted practical technology adoption</li>
            </ul>
          </div>

          <div className="card">
            <h3>Programmer (2020 - 2023)</h3>
            <p>SRM Institute of Science and Technology</p>
            <ul>
              <li>Maintained eTools server across campuses</li>
              <li>Handled MongoDB data operations</li>
              <li>Managed web hosting and uptime monitoring</li>
            </ul>
          </div>

          <div className="card">
            <h3>IT Trainer (2019 - 2020)</h3>
            <p>Livewire, Thanjavur</p>
            <ul>
              <li>Trained students in Python, C, Django</li>
              <li>Designed hands-on lab sessions</li>
              <li>Conducted workshops in engineering colleges</li>
            </ul>
          </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section" data-aos="flip-up">
        <div className="container">
          <SectionHeading icon={FiBookOpen}>Education</SectionHeading>

          <div className="content-grid education-grid">
          <div className="card">
            <h3>Ph.D - Completed</h3>
            <p>SRM Institute of Science and Technology- Kattankulathur, Chennai</p>
          </div>

          <div className="card">
            <h3>M.E Computer Science and Engineering</h3>
            <p>Parisutham Institute of Technology and Science, Thanjavur</p>
          </div>

          <div className="card">
            <h3>B.E Computer Science and Engineering</h3>
            <p>Anjalai Ammal Mahalingam Engineering College, Thiruvar</p>
          </div>

          <div className="card">
            <h3>Diploma in Information Technology</h3>
            <p>Periyar Centenary Polytechnic College, Thanjavur</p>
          </div>
          </div>
        </div>
      </section>

      <section id="publications" className="section" data-aos="fade-up">
        <div className="container">
          <div className="scholarly-grid">
            <div>
              <SectionHeading icon={FiBookOpen}>Publications</SectionHeading>
              <div className="card">
                <ul>
                  <li>Underwater energy harvesting model for agricultural applications using stochastic network calculus</li>
                  <li>Energy harvesting using stochastic network calculus for monitoring underwater tunneling applications</li>
                  <li>Improve Energy Harvesting Rate of Sensor Nodes Using Stochastic Network Calculus for Aquatic Applications</li>
                  <li>Energy harvesting-based routing for prolonging sensor node lifespan in underwater networks using stochastic network calculus</li>
                  <li>Stochastic network calculus-based energy harvesting model for underwater agriculture</li>
                  <li>Increasing Energy Harvesting Rates for Underwater Wireless Sensor Networks Using Stochastic Network Calculus</li>
                </ul>
              </div>
            </div>
            <div>
              <SectionHeading icon={FiMic}>Conference Papers</SectionHeading>
              <div className="card">
                <ul>
                  <li>Analysis on energy harvesting techniques for underwater wireless sensor networks</li>
                  <li>Implementation of routing protocol in underwater sensor networks for energy harvesting</li>
                </ul>
              </div>
            </div>
          </div>
          <p className="scholar-link">
            <a href="https://scholar.google.co.in/citations?user=7GtoFGAAAAAJ" target="_blank" rel="noreferrer">
              View Google Scholar profile
            </a>
          </p>
        </div>
      </section>

      <section id="projects" className="section apple-section" data-aos="fade-up">
  <div className="container">

    <SectionHeading icon={FiFolder}>Projects</SectionHeading>

    <div className="apple-stack projects-grid">

      <div className="card apple-card">
        <div className="apple-card-header">
          <h3>Diploma Project</h3>
          <span className="apple-badge">Academic</span>
        </div>

        <p className="apple-highlight">Thin Client System</p>

        <ul className="apple-list">
          <li>Developed a simple thin client system architecture</li>
          <li>Worked collaboratively in a team of four members</li>
          <li>Focused on centralized computing and resource sharing</li>
        </ul>
      </div>

      <div className="card apple-card">
        <div className="apple-card-header">
          <h3>Undergraduate Project</h3>
          <span className="apple-badge">Engineering</span>
        </div>

        <p className="apple-highlight">Web Service Brokering System</p>

        <ul className="apple-list">
          <li>Designed a system to provide services from server to end users</li>
          <li>Implemented service brokering logic for efficient communication</li>
          <li>Completed as a team project with four members</li>
        </ul>
      </div>

      <div className="card apple-card">
        <div className="apple-card-header">
          <h3>Postgraduate Project</h3>
          <span className="apple-badge">Engineering</span>
        </div>

        <p className="apple-highlight">
          Traffic Indexing Cloud Analytics over Edge Network (IoT)
        </p>

        <ul className="apple-list">
          <li>Developed an IoT-based traffic analytics system</li>
          <li>Utilized edge computing for faster data processing</li>
          <li>Focused on cloud-based indexing and real-time insights</li>
        </ul>
      </div>

      <div className="card apple-card research-card">
  <div className="apple-card-header">
    <h3>Research Work</h3>
    <span className="apple-badge badge-live">Completed</span>
  </div>

  <p className="apple-highlight">
    Energy Harvesting in Underwater Wireless Sensor Networks
  </p>

  <ul className="apple-list">
    <li>Exploring sustainable energy solutions for underwater sensor nodes</li>
    <li>Focusing on energy harvesting techniques from ocean environments</li>
    <li>Analyzing efficiency, reliability, and long-term deployment challenges</li>
    <li>Currently in research and development phase</li>
  </ul>
</div>

    </div>
  </div>
</section>


<section id="certifications" className="section apple-section" data-aos="fade-up">
  <div className="container">

    <SectionHeading icon={FiAward}>Faculty Development Programs, Certifications & Workshops</SectionHeading>

    <div className="apple-stack credential-grid">
      <div className="card apple-card apple-list-card">
        <div className="apple-card-header">
          <h3>Faculty Development Programs</h3>
          <span className="apple-badge">FDP</span>
        </div>
        <ul className="apple-list spaced">
          <li>No faculty development programs listed</li>
        </ul>
      </div>

      <div className="card apple-card apple-list-card">
        <div className="apple-card-header">
          <h3>Certifications</h3>
          <span className="apple-badge">Certified</span>
        </div>
        <ul className="apple-list spaced">
          <li>
            Completed <strong>Core Java</strong> and
            <strong> Routing & Switching Server</strong> at Livewire
          </li>
        </ul>
      </div>

      <div className="card apple-card apple-list-card">
        <div className="apple-card-header">
          <h3>Workshops</h3>
          <span className="apple-badge">Attended</span>
        </div>
        <ul className="apple-list spaced">
          <li>
            Participated in a <strong>2-Day Online Workshop on Generative AI: From Fundamentals to Real-World Applications</strong>, organized by the Department of Computer Technology – UG, Kongu Engineering College (Autonomous)
          </li>
          <li>
            Workshop on <strong>Android, Windows Phone 8, Blackberry, Nokia App Development</strong>
          </li>
          <li>
            Workshop on <strong>Big Data</strong> by DataMits Software Pvt. Ltd.
          </li>
        </ul>
      </div>
    </div>

  </div>
</section>

      {/* CONTACT */}
      <section id="contact" className="section" data-aos="fade-up">
        <div className="container card">
          <SectionHeading icon={FiMail}>Contact</SectionHeading>

          <div className="contact-grid">
            <div>
              <h4>Phone</h4>
              <p>9994563839</p>
            </div>

            <div>
              <h4>Email</h4>
              <p>
                <a href="mailto:srvigneshraj93@gmail.com">
                  srvigneshraj93@gmail.com
                </a>
              </p>
            </div>

            <div>
              <h4>Location</h4>
              <p>Tamil Nadu, India</p>
            </div>

            <div>
              <h4>Profiles</h4>
              <p>
                <a href="https://orcid.org/0000-0002-5339-9065" target="_blank" rel="noreferrer">
                  ORCID
                </a>
                {" | "}
                <a href="https://scholar.google.co.in/citations?user=7GtoFGAAAAAJ" target="_blank" rel="noreferrer">
                  Google Scholar
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>
<Footer/>
    </div>
  );
}

export default App;