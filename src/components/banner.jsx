import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../img/grad_pic.jpg";
import cv from "../files/Capricho, Michael Anthony L.pdf";
import { Download, ArrowDown } from 'react-bootstrap-icons';
import TrackVisibility from 'react-on-screen';
import '../css/Banner.css'

function Banner() {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const [index, setIndex] = useState(1);
  const toRotate = [ "Software Developer", "Aspiring Full Stack Developer" ];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => { clearInterval(ticker) };
  }, [text])

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setIndex(prevIndex => prevIndex - 1);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setIndex(1);
      setDelta(500);
    } else {
      setIndex(prevIndex => prevIndex + 1);
    }
  }


  const handleDownload = (e) => {
    const link = document.createElement("a");
    link.href = cv; // relative to public folder 
    link.download = "Capricho, Michael Anthony L.pdf"; // file name for download
    link.click();
    e.preventDefault(); 
  };


  return (
    <section className="banner" id="home">
      <div className="banner-glow banner-glow-one"></div>
      <div className="banner-glow banner-glow-two"></div>
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "banner-copy reveal visible" : "banner-copy reveal"}>
                <span className="availability"><span></span> Available for opportunities</span>
                <h1>Building useful things<br /><span className="txt-rotate"><span className="wrap">{text}</span></span></h1>
                  <p>I'm Mike, a Cum Laude IT graduate and software programmer focused on creating clean, reliable digital experiences.</p>
                  <div className="banner-actions">
                    <button type="button" className="primary-btn" onClick={() => handleDownload()}>Download CV <Download size={18} /></button>
                    <a href="#projects" className="text-btn">View my work <ArrowDown size={17} /></a>
                  </div>
              </div>}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={4}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "portrait-wrap reveal visible" : "portrait-wrap reveal"}>
                  <div className="portrait-ring"></div>
                  <img src={headerImg} alt="Michael Anthony L. Capricho" className="grad-pic"/>
                  <div className="experience-chip"><strong>IT</strong><span>Graduate &<br />Software Programmer</span></div>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Banner;