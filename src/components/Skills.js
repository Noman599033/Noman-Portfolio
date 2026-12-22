
import 'react-multi-carousel/lib/styles.css';
import colorSharp from "../assets/img/color-sharp.png"
import { Col, Row } from "react-bootstrap";
import { skills, skillsFramework, skillsDB, skillsTools } from "../content_option";
import React from "react";
import { CodeSlash, Layers, Database, Tools } from "react-bootstrap-icons";

export const Skills = () => {
    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };

    return (
        <section className="skill" id="skills">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="skill-bx wow zoomIn">
                            <h2>Skills</h2>
                            <p>Full-Stack Software Engineer with 3+ years of experience in PHP (Laravel), TypeScript, JavaScript (ES6+), React.js, Next.js, and Vue.js.<br></br> Experienced in MSSQL, PostgreSQL, MySQL, and MongoDB, plus RESTful APIs, SurjoPay/SonaliSheba payment gateways,<br></br> Jasper Studio, Git/GitHub, Xerox DocuShare, Docker, and Nginx.</p>

                            <Row className="sec_sp">
                                <Col lg="3">
                                    <h3 className="color_sec py-4">Programming Language</h3>
                                </Col>
                                <Col lg="9">
                                    {skills.map((data, i) => {
                                        return (
                                            <div key={i} className="skill-circle-item">
                                                <div className="progress blue">
                                                    <span className="progress-left">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <span className="progress-right">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <div className="progress-value"><img src={data.icon} alt={data.name} className="skill-tech-icon" /></div>
                                                </div>
                                                <div className="progress-name">{data.name}</div>
                                            </div>
                                        );
                                    })}
                                </Col>
                            </Row>
                            <Row className="sec_sp">
                                <Col lg="3">
                                    <h3 className="color_sec py-4">Framework</h3>
                                </Col>
                                <Col lg="9">
                                    {skillsFramework.map((data, i) => {
                                        return (
                                            <div key={i} className="skill-circle-item">
                                                <div className="progress blue">
                                                    <span className="progress-left">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <span className="progress-right">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <div className="progress-value"><img src={data.icon} alt={data.name} className="skill-tech-icon" /></div>
                                                </div>
                                                <div className="progress-name">{data.name}</div>
                                            </div>
                                        );
                                    })}
                                </Col>
                            </Row>
                            <Row className="sec_sp">
                                <Col lg="3">
                                    <h3 className="color_sec py-4">Database</h3>
                                </Col>
                                <Col lg="9">
                                    {skillsDB.map((data, i) => {
                                        return (
                                            <div key={i} className="skill-circle-item">
                                                <div className="progress blue">
                                                    <span className="progress-left">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <span className="progress-right">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <div className="progress-value"><img src={data.icon} alt={data.name} className="skill-tech-icon" /></div>
                                                </div>
                                                <div className="progress-name">{data.name}</div>
                                            </div>
                                        );
                                    })}
                                </Col>
                            </Row>
                            <Row className="sec_sp">
                                <Col lg="3">
                                    <h3 className="color_sec py-4">Tools & Platforms</h3>
                                </Col>
                                <Col lg="9">
                                    {skillsTools.map((data, i) => {
                                        return (
                                            <div key={i} className="skill-circle-item">
                                                <div className="progress blue">
                                                    <span className="progress-left">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <span className="progress-right">
                                                        <span className="progress-bar"></span>
                                                    </span>
                                                    <div className="progress-value"><img src={data.icon} alt={data.name} className="skill-tech-icon" /></div>
                                                </div>
                                                <div className="progress-name">{data.name}</div>
                                            </div>
                                        );
                                    })}
                                </Col>
                            </Row>
                        </div>
                    </div>
                </div>
            </div>
            <img className="background-image-left" src={colorSharp} alt="Image" />
        </section>
    )
}
