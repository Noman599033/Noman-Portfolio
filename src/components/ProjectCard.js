import { useState } from "react";
import { Col, Modal, Button, Badge, Tabs, Tab } from "react-bootstrap";

export const ProjectCard = ({
  title,
  description,
  imgUrl,
  CodeLink,
  demoLink,
  techStack = [],
  challenges = "",
  futurePlans = "",
}) => {
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const handleOpen = () => {
    setActiveTab("overview");
    setShowModal(true);
  };

  return (
    <>
      <Col size={12} sm={6} md={4}>
        <div className="project-card-wrapper">
          <div className="proj-imgbx" onClick={handleOpen} style={{ cursor: "pointer" }}>
            <img src={imgUrl} alt={title} />
            <div className="proj-txtx">
              <h4>{title}</h4>
              <span>{description}</span>
            </div>
          </div>
          <div className="projBtnDiv">
            <button className="projBtn" onClick={handleOpen}>
              Details
            </button>
          </div>
        </div>
      </Col>

      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        centered
        contentClassName="portfolio-modal-content"
      >
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title className="d-flex align-items-center gap-2">
            <span>{title}</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-3 text-center">
            <img
              src={imgUrl}
              alt={title}
              className="img-fluid rounded shadow"
              style={{ maxHeight: "260px", objectFit: "cover", width: "100%" }}
            />
          </div>

          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k || "overview")}
            className="mb-3 project-detail-tabs"
          >
            <Tab eventKey="overview" title="Overview & Tech">
              <h6 className="modal-section-title">Main Technology Stack</h6>
              <div className="mb-3 d-flex flex-wrap gap-2">
                {techStack.map((tech, idx) => (
                  <Badge key={idx} bg="secondary" className="px-3 py-2">
                    {tech}
                  </Badge>
                ))}
              </div>
              <h6 className="modal-section-title">Brief Description</h6>
              <p className="modal-text">{description}</p>
            </Tab>

            <Tab eventKey="challenges" title="Challenges Faced">
              <h6 className="modal-section-title">Challenges & Problem Solving</h6>
              <p className="modal-text">{challenges}</p>
            </Tab>

            <Tab eventKey="future" title="Future Plans">
              <h6 className="modal-section-title">Potential Improvements & Future Plans</h6>
              <p className="modal-text">{futurePlans}</p>
            </Tab>
          </Tabs>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between">
          <div className="d-flex gap-2 flex-wrap">
            {demoLink ? (
              <Button
                variant="primary"
                href={demoLink}
                target="_blank"
                rel="noreferrer"
              >
                Live Project
              </Button>
            ) : (
              <Button variant="outline-secondary" disabled>
                Live Link Unavailable
              </Button>
            )}
            {CodeLink ? (
              <Button
                variant="outline-light"
                href={CodeLink}
                target="_blank"
                rel="noreferrer"
              >
                GitHub Repository (Client)
              </Button>
            ) : (
              <Button variant="outline-secondary" disabled>
                Repo Private / Unavailable
              </Button>
            )}
          </div>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
