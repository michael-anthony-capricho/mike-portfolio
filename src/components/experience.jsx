import { Container } from "react-bootstrap";
import { BriefcaseFill, Calendar3 } from "react-bootstrap-icons";
import "../css/Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <Container>
        <div className="section-heading">
          <span>Where I've contributed</span>
          <h1>Work Experience</h1>
        </div>

        <article className="experience-card">
          <div className="experience-marker">
            <BriefcaseFill />
          </div>
          <div className="experience-content">
            <div className="experience-header">
              <div>
                <h2>Software Programmer</h2>
                <h3>Datascope Communications (Phil), Inc.</h3>
              </div>
              <span className="experience-date">
                <Calendar3 />
                2023–2025
              </span>
            </div>
            <ul className="experience-list">
              <li>Debugged and developed a high-performance C/C++ file validation program that processed hundreds of records per second, reducing manual output errors.</li>
              <li>Automated data workflows and created validation reports using C#.NET and LINQ, improving efficiency for datasets containing millions of records.</li>
              <li>Enhanced system reliability and optimized memory handling by integrating in-house DLLs and external libraries, reducing file output errors.</li>
              <li>Created SDLC documentation and flowcharts, improving team onboarding time.</li>
            </ul>
          </div>
        </article>

        <article className="experience-card">
          <div className="experience-marker">
            <BriefcaseFill />
          </div>
          <div className="experience-content">
            <div className="experience-header">
              <div>
                <h2>ETL Developer</h2>
                <h3>ADEC Innovations Corp.</h3>
              </div>
              <span className="experience-date">
                <Calendar3 />
                2025–Present
              </span>
            </div>
            <ul className="experience-list">
              <li>Developed and optimized ETL tools, internal applications, and high-volume web scraping solutions using C# and Python, processing datasets with over 10,000 records while improving efficiency and reducing system resource consumption.</li>
              <li>Built an automation tool that processes PDF files to extract key information and automatically send email notifications and reports, streamlining data handling and communication workflows.</li>
              <li>Migrated existing web scraping processes from C# to Python for faster and more scalable automation, optimized SQL scripts for data cleaning and validation, and used GitHub for source code backup and version control.</li>
            </ul>
          </div>
        </article>
      </Container>
    </section>
  );
}

export default Experience;
