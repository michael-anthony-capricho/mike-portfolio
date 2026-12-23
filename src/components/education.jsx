import { Container, Card, CardBody } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock } from '@fortawesome/free-solid-svg-icons'
import ccat from '../img/ccat.jpg'
import ama from '../img/ama.jpg'
import '../css/Education.css'


function educ(){
      return (
        <section className="education" id="education">
          <Container>
            <div className="section-heading">
              <span>My journey</span>
              <h1>Education</h1>
            </div>
            <div className="education-grid">
              
              <div className="education-card">
                <Card>
                  <img src={ccat} className="card-img-top" alt="Cavite State University campus"></img>
                  <CardBody p={4}>
                    <h3 className="fw-bold">Cavite State University</h3>
                    <h4>Bachelor of Science in Information Technology</h4>
                    <p className="text-muted mb-4"><FontAwesomeIcon icon={faClock} /> 2018-2023</p>
                      <ul className="acheivement-lists">
                        <li>Vice-President Lister</li>
                        <li>Cum Laude</li>
                      </ul>
                  </CardBody>
                </Card>
              </div>
            
              <div className="education-card">
                <Card>
                  <img src={ama} className="card-img-top" alt="AMA Cavite Campus"></img>
                  <CardBody p={4}>
                    <h3 className="fw-bold">AMA Cavite Campus</h3>
                    <h4>ICT – Computer Programming</h4>
                    <p className="text-muted mb-4"><FontAwesomeIcon icon={faClock} /> 2016-2018</p>
                      <ul className="acheivement-lists">
                        <li>Academic Excellence Award</li>
                      </ul>
                  </CardBody>
                </Card>
              </div>
            </div>
          </Container>
        </section>
      )
}

export default educ;