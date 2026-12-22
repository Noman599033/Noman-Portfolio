import { Container, Row, Col } from "react-bootstrap";

const highlights = [
  {
    badge: "Enterprise Impact",
    title: "National-Scale Software Delivery",
    description:
      "Contributed to the IDRA (Insurance Development and Regulatory Authority of Bangladesh) platform at CNS Ltd., building reliable modules with Laravel, Ajax, and MSSQL.",
  },
  {
    badge: "Research & Innovation",
    title: "Computer Vision & Augmented Reality",
    description:
      "Explored academic research in Computer Vision and Augmented Reality, bridging theoretical AI concepts with practical interactive applications.",
  },
  {
    badge: "Continuous Growth",
    title: "Rapid Progression",
    description:
      "Grew from Trainee Software Engineer to Software Engineer within two years through ownership, fast learning, and consistent delivery.",
  },
];

export const Highlights = () => {
  return (
    <section className="highlights-section" id="highlights">
      <Container>
        <div className="section-header text-center mb-5">
          <h2>What Sets Me Apart</h2>
          <p>
            Key milestones, research interests, and engineering values that
            define my work.
          </p>
        </div>
        <Row className="g-4">
          {highlights.map((item, idx) => (
            <Col key={idx} xs={12} md={4}>
              <div className="portfolio-card h-100">
                <span className="highlight-badge">{item.badge}</span>
                <h4 className="mt-3 mb-2">{item.title}</h4>
                <p className="card-desc">{item.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
