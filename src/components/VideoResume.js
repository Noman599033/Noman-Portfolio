import { Container, Row, Col } from "react-bootstrap";

export const VideoResume = () => {
  // Replace VIDEO_EMBED_URL with your YouTube/Google Drive embed URL or local MP4 path
  const videoEmbedUrl = "";

  return (
    <section className="video-resume-section" id="video-resume">
      <Container>
        <div className="section-header text-center mb-5">
          <h2>Video Resume (Under 2 Minutes)</h2>
          <p>
            A quick introduction covering my designation, work journey, key
            learnings, and future goals.
          </p>
        </div>
        <Row className="align-items-center g-4">
          <Col xs={12} lg={6}>
            <div className="video-frame-box">
              {videoEmbedUrl ? (
                <iframe
                  src={videoEmbedUrl}
                  title="Md. Abdullah Al Noman - Video Resume"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="video-placeholder">
                  <h5>Video Resume Ready to Embed</h5>
                  <p className="mb-0">
                    Add your YouTube/Google Drive embed link in{" "}
                    <code>src/components/VideoResume.js</code> (under 2 min).
                  </p>
                </div>
              )}
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div className="portfolio-card">
              <h4 className="mb-3">Video Summary & Talking Points</h4>
              <ul className="video-points-list">
                <li>
                  <strong>Designation:</strong> Software Engineer (Full Stack
                  Web Developer).
                </li>
                <li>
                  <strong>30-Second Journey:</strong> Started as a Trainee
                  Software Engineer at CNS Ltd. in 2023, progressed to Assistant
                  Software Engineer, and now serve as a Software Engineer
                  building enterprise web applications.
                </li>
                <li>
                  <strong>What I Have Learned:</strong> Production-grade PHP
                  (Laravel), React, JavaScript, MSSQL/MySQL/MongoDB, and
                  collaborative agile delivery.
                </li>
                <li>
                  <strong>Future Learning Plans:</strong> Deepening cloud
                  architecture, scalable microservices, and modern AI-assisted
                  web engineering.
                </li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
