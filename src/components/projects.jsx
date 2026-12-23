import { Container } from "react-bootstrap";
import { ArrowUpRight } from 'react-bootstrap-icons';
import webpos from '../img/webpos.png';
import portfolio from '../img/portfolio.png';
import '../css/Projects.css';
import { MDBCard, MDBCardImage, MDBCardBody, MDBCardTitle, MDBCardText, MDBRow, MDBCol} from 'mdb-react-ui-kit';


function project(){
      return (
        <section className="projects" id="projects">
          <Container>
            <div className="section-heading">
              <span>Selected work</span>
              <h1 className="projects-header">Projects</h1>
            </div>
            <MDBRow className='row-cols-1 row-cols-md-2 g-4'>
                <MDBCol>
                    <MDBCard className="project-card">
                    <MDBCardImage
                        src={webpos}
                        alt='WebPOS: Web-based Food Ordering System'
                        position='top'
                        style={{ width: '100%', height: '360px', objectFit: 'cover',  objectPosition: 'center' }}
                    />
                    <MDBCardBody>
                        <div className="project-meta"><span>Web Development</span><ArrowUpRight /></div>
                        <MDBCardTitle>WebPOS: Web-based Food Ordering System</MDBCardTitle>
                        <MDBCardText>
                        A web-based food ordering platform with QR code scanning and PayPal and PayMongo payments. It features real-time inventory tracking and a Node.js and Firebase backend, serving over 100 daily users.
                        </MDBCardText>
                    </MDBCardBody>
                    </MDBCard>
                </MDBCol>
                <MDBCol>
                    <MDBCard className="project-card">
                    <MDBCardImage
                        src={portfolio}
                        alt='Portfolio'
                        position='top'
                        style={{ width: '100%', height: '360px', objectFit: 'cover',  objectPosition: 'center' }}
                    />
                    <MDBCardBody>
                        <div className="project-meta"><span>Portfolio</span><ArrowUpRight /></div>
                        <MDBCardTitle>Portfolio</MDBCardTitle>
                        <MDBCardText>
                        A React portfolio created to explore modern front-end development, showcasing projects, skills, and experience in a responsive design.
                        </MDBCardText>
                    </MDBCardBody>
                    </MDBCard>
                </MDBCol>
            </MDBRow>
          </Container>
        </section>
      )
}

export default project;