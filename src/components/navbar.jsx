import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css'
import { useEffect, useState } from 'react';
import { Facebook, Instagram, Linkedin } from 'react-bootstrap-icons';
import '../css/Navbar.css'

const sectionNavigation = [
    { id: 'home', key: 'home' },
    { id: 'education', key: 'education' },
    { id: 'experience', key: 'experience' },
    { id: 'projects', key: 'projects' },
    { id: 'skills', key: 'skills' },
    { id: 'contact-me', key: 'contactme' },
];

function BasicExample() {
    const [activeLink, setActiveLink] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const [expanded, setExpanded] = useState(false);


    useEffect(() => {
        const onScroll = () =>{
            setScrolled(window.scrollY > 50);

            let currentSection = 'home';
            sectionNavigation.forEach(({ id, key }) => {
                const section = document.getElementById(id);
                if (section && section.getBoundingClientRect().top <= 120) {
                    currentSection = key;
                }
            });
            setActiveLink(currentSection);
        }

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, [])

    const onUpdateActiveLink = (value) => {
        setActiveLink(value);
        setExpanded(false);
    } 

  return (
    <Navbar expand="lg" fixed="top" expanded={expanded} onToggle={setExpanded} className={scrolled ? "scrolled" : ""}>
      <Container>
        <Navbar.Brand href="#home" onClick={() => onUpdateActiveLink('home')}>
          <span className="brand-mark">M</span>
          <span>Mike</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav activeKey={activeLink} className="ms-auto align-items-lg-center">
            <Nav.Link eventKey="home" href="#home" className="navbar-link" onClick={() => onUpdateActiveLink('home')}>Home</Nav.Link>
            <Nav.Link eventKey="education" href="#education" className="navbar-link" onClick={() => onUpdateActiveLink('education')}>Education</Nav.Link>
            <Nav.Link eventKey="experience" href="#experience" className="navbar-link" onClick={() => onUpdateActiveLink('experience')}>Experience</Nav.Link>
            <Nav.Link eventKey="projects" href="#projects" className="navbar-link" onClick={() => onUpdateActiveLink('projects')}>Projects</Nav.Link>
            <Nav.Link eventKey="skills" href="#skills" className="navbar-link" onClick={() => onUpdateActiveLink('skills')}>Skills</Nav.Link>
            <Nav.Link eventKey="contactme" href="#contact-me" className="navbar-link" onClick={() => onUpdateActiveLink('contactme')}>Contact</Nav.Link>
          </Nav>
          <span className='navbar-text'>
            <div className='social-icon'>
                <a href="https://www.facebook.com/xMikeeeeyx/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
                <a href="https://www.instagram.com/euthanasia.666/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
                <a href="https://www.linkedin.com/in/michael-anthony-capricho-8b5a51224" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            </div>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;