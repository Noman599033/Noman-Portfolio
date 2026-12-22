import React from "react";
import "./style.css";
import { Row, Col } from "react-bootstrap";
import {
  dataabout,
  educationtimeline,
  worktimeline,
} from "../../content_option";

export const About = () => {
  return (
      <section className="about" id="about">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx wow zoomIn">
              <h2>About Myself</h2>
              <Row className="sec_sp">
                <Col lg="12">
                  <div className="aboutme-card">
                    {dataabout.aboutme.split("\n\n").map((para, idx) => (
                      <p key={idx} className="aboutme-para">
                        {para}
                      </p>
                    ))}
                  </div>
                </Col>
              </Row>
              <Row className="sec_sp" id="education">
                <Col lg="5">
                  <h3 className="color_sec py-4">Educational Qualification</h3>
                </Col>
                <Col lg="7">
                  <div className="timeline-list">
                    {educationtimeline.map((data, i) => (
                      <div key={i} className="timeline-card">
                        <div className="timeline-dot" />
                        <div className="timeline-header">
                          <h5 className="timeline-title">{data.degree}</h5>
                          <span className="timeline-badge">{data.year}</span>
                        </div>
                        <div className="timeline-subtitle">{data.institution}</div>
                        <div className="timeline-detail">{data.details}</div>
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>
              <Row className="sec_sp">
                <Col lg="5">
                  <h3 className="color_sec py-4">Work Timeline</h3>
                </Col>
                <Col lg="7">
                  <div className="timeline-list">
                    {worktimeline.map((data, i) => (
                      <div key={i} className="timeline-card">
                        <div className="timeline-dot" />
                        <div className="timeline-header">
                          <h5 className="timeline-title">{data.jobtitle}</h5>
                          <span className="timeline-badge">{data.date}</span>
                        </div>
                        <div className="timeline-subtitle">{data.where}</div>
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </div>
      </section>
  );
};
