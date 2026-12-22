import { useState } from "react";
import { Container, Row, Col, Modal, Button } from "react-bootstrap";

const blogStories = [
  {
    id: 1,
    title: "From Trainee to Software Engineer: Lessons from My First Enterprise Project",
    date: "Real-Life Story • Career",
    readTime: "4 min read",
    excerpt:
      "Stepping into CNS Ltd. as a Trainee Software Engineer and contributing to the IDRA project taught me how real-world systems are built under pressure.",
    content: [
      "When I joined Computer Network Systems (CNS) Ltd. as a Trainee Software Engineer in February 2023, I had academic knowledge of PHP, JavaScript, and databases—but working on a national-scale enterprise system like the Insurance Development and Regulatory Authority (IDRA) project was a completely different experience.",
      "Early on, I struggled with understanding large legacy codebases and strict regulatory data validation rules. Instead of getting overwhelmed, I started breaking down each module, asking senior engineers targeted questions, and documenting every workflow I learned.",
      "Within a few months, I was promoted to Assistant Software Engineer and later Software Engineer. That journey taught me that consistency, curiosity, and clear communication matter just as much as writing code.",
    ],
  },
  {
    id: 2,
    title: "Why Debugging Taught Me Patience Beyond Programming",
    date: "Real-Life Story • Growth",
    readTime: "3 min read",
    excerpt:
      "A late-night production bug during a critical release changed how I approach problems both in software engineering and in everyday life.",
    content: [
      "Every developer remembers that one bug that refuses to show up locally but breaks in staging right before a deadline. For me, it was an Ajax request and database transaction mismatch that only triggered under specific user roles.",
      "After hours of guessing, I stepped back, took a short break, and systematically traced the network payload, server logs, and SQL queries one by one. I found the root cause in 15 minutes.",
      "That night taught me a lesson I carry everywhere: panic clouds judgment, while calm, step-by-step observation solves almost any problem.",
    ],
  },
];

export const Blog = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <section className="blog-section" id="blog">
      <Container>
        <div className="section-header text-center mb-5">
          <h2>Real-Life Stories & Blog</h2>
          <p>
            Reflections from my engineering journey, challenges overcome, and
            lessons learned along the way.
          </p>
        </div>
        <Row className="g-4">
          {blogStories.map((story) => (
            <Col key={story.id} xs={12} md={6}>
              <div className="portfolio-card h-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="card-meta">{story.date} • {story.readTime}</span>
                  <h4 className="mt-2 mb-3">{story.title}</h4>
                  <p className="card-desc">{story.excerpt}</p>
                </div>
                <div className="mt-3">
                  <button
                    className="projBtn"
                    onClick={() => setSelectedStory(story)}
                  >
                    Read Full Story
                  </button>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal
        show={Boolean(selectedStory)}
        onHide={() => setSelectedStory(null)}
        size="lg"
        centered
        contentClassName="portfolio-modal-content"
      >
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title>{selectedStory?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="card-meta mb-3">
            {selectedStory?.date} • {selectedStory?.readTime}
          </p>
          {selectedStory?.content.map((para, idx) => (
            <p key={idx} className="modal-text">
              {para}
            </p>
          ))}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedStory(null)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
};
