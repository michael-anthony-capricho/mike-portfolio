import { Container } from "react-bootstrap";
import cSharp from '../img/csharp.png'
import dotNet from '../img/dotnet.png'
import cpp from '../img/c++.svg'
import js from '../img/javascript.png'
import htmlPng from '../img/html.png'
import cssPng from '../img/css.png'
import nodejsPng from '../img/nodejs.webp'
import jqueryPng from '../img/jquery.png'
import sqlPng from '../img/sql.png'
import firebasePng from '../img/firebase.png'
import apiPng from '../img/api.png'
import reacjsPng from '../img/reactjs.webp'
import '../css/Skills.css'
import { MDBCard, MDBCardImage, MDBCardBody, MDBCardTitle, MDBRow, MDBCol} from 'mdb-react-ui-kit';
import { motion as Motion } from 'framer-motion'


function Skills(){
    const showcont = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.04,
            }
        }
    }

    const item = {
        hidden: {
            opacity: 0,
            y: 24
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                ease: "easeOut",
                duration: 0.45
            }
        }
    }
    
      return (
        <section className="skills" id="skills">
          <Container>
          <Motion.div
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span>What I work with</span>
            <h1>Skills</h1>
          </Motion.div>
            <Motion.div
                    variants={showcont}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.1 }}>
            <MDBRow className='skills-grid row-cols-1 row-cols-md-5 g-4'>
                
                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={cSharp}
                                alt='C#'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>C#</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={dotNet}
                                alt='.NET'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>.NET</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={cpp}
                                alt='C++'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>C++</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={js}
                                alt='JavaScript'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>JavaScript</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={htmlPng}
                                alt='HTML'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>HTML</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={cssPng}
                                alt='CSS'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>CSS</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={nodejsPng}
                                alt='NodeJs'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>NodeJS</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={jqueryPng}
                                alt='JQuery'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>JQuery</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={sqlPng}
                                alt='SQL'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>SQL</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={firebasePng}
                                alt='Firebase Database'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>Firebase Database</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={apiPng}
                                alt='API Integration'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>API Integration</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>
                        </Motion.div>
                    </MDBCol>

                    <MDBCol>
                        <Motion.div variants={item}>
                            <MDBCard alignment="center" className="card-size">
                            <MDBCardImage
                                src={reacjsPng}
                                alt='ReactJS'
                                position='top'
                                style={{objectFit: 'cover',  objectPosition: 'center', textAlign: 'center', width: '100px', height: '100px' }}
                            />
                            <MDBCardBody>
                                <MDBCardTitle>ReactJS</MDBCardTitle>
                            </MDBCardBody>
                            </MDBCard>  
                        </Motion.div>
                    </MDBCol>

                
            </MDBRow>
            </Motion.div>
          </Container>
        </section>
      )
}

export default Skills;