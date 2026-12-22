import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import hireme from "../assets/img/hireme.png";
import posterbuilder from "../assets/img/posterbuilder.png";
import jobshunter from "../assets/img/jobshunter.png";
import kncafe from "../assets/img/kncafe.png";
import qhero from "../assets/img/qhero.png";
import aihub from "../assets/img/aihub.png";
import justice from "../assets/img/justice.png";
import bdcrops from "../assets/img/bdcrops.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import wcfootball from "../assets/img/wcfootball.jpg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const phpProjects = [
    {
      title: "HireMe",
      description: "Hire Me is a website which provide vehicles without drivers for some days. People can also provide their unused vehicles for rent. It’s implemented by using HTML, CSS, PHP, JavaScript.",
      imgUrl: hireme,
      demoLink: "https://noman599033.github.io/hire-me/",
      CodeLink: "https://github.com/Noman599033/hire-me",
      techStack: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
      challenges: "Designing a clean booking availability flow and preventing overlapping rental dates for the same vehicle.",
      futurePlans: "Add online payment gateway integration, real-time GPS tracking, and automated email/SMS booking confirmations.",
    },
    {
      title: "BDCrops",
      description: "BDCrops is a website where user can buy fresh crops and vegetables.",
      imgUrl: bdcrops,
      demoLink: "https://bdcrops.infinityfree.io/",
      CodeLink: "https://github.com/Noman599033/bdcrops",
      techStack: ["HTML", "CSS", "PHP", "MySQL", "Bootstrap"],
      challenges: "Managing inventory updates for perishable items and building a responsive product catalog.",
      futurePlans: "Deploy a live demo, add farmer-to-buyer direct messaging, and integrate mobile banking checkout.",
    },
    {
      title: "Rent Management",
      description: "Rent Management is a web application for managing rental properties, tenants, monthly rent collection, and payment records.",
      imgUrl: "",
      demoLink: "",
      CodeLink: "https://github.com/Noman599033/Rent-Management",
      techStack: ["HTML", "CSS", "PHP", "MySQL", "Bootstrap"],
      challenges: "Tracking monthly rent dues, tenant lease histories, and preventing duplicate payment entries.",
      futurePlans: "Deploy a live demo, add automated rent reminders, and generate downloadable PDF rent receipts.",
    },
  ];

  const jsProjects = [
    {
      title: "Poster Builder",
      description: "The Poster Builder app is a user-friendly tool that allows users to easily create customized posters. Users can add headers, images, and descriptions, and then download the final design as an image file. With a simple interface and customizable options, it's perfect for both beginners and professionals looking to create visually appealing posters without any hassle.",
      imgUrl: posterbuilder,
      demoLink: "https://noman599033.github.io/Poster-Builder/",
      CodeLink: "https://github.com/Noman599033/Poster-Builder",
      techStack: ["JavaScript", "HTML5", "CSS3", "Canvas/Export"],
      challenges: "Ensuring accurate layout rendering and clean image export across different screen resolutions.",
      futurePlans: "Add drag-and-drop templates, custom font selection, and multi-format export (PDF/SVG).",
    },
    {
      title: "Jobs Hunter",
      description: "The Jobs Hunter app is a user-friendly tool that allows users to help in finding job for users.",
      imgUrl: jobshunter,
      demoLink: "https://jolly-yeot-69ca78.netlify.app/",
      CodeLink: "https://github.com/Noman599033",
      techStack: ["React", "React Router", "Tailwind CSS", "JavaScript"],
      challenges: "Implementing persistent local storage for applied jobs and dynamic filtering by job type.",
      futurePlans: "Connect to a live job-board API, add user authentication, and include resume upload support.",
    },
    {
      title: "Knowledge Cafe",
      description: "The Knowledge Cafe app is a user-friendly tool that allows users to easily bookmark the blog and user can easily count the reading time for bookmarked.",
      imgUrl: kncafe,
      demoLink: "https://knowledge-cafe-noman033.netlify.app/",
      CodeLink: "https://github.com/Noman599033",
      techStack: ["React", "JavaScript", "CSS3", "REST JSON"],
      challenges: "Managing state synchronization between bookmarked articles and total reading time calculation.",
      futurePlans: "Add user accounts, article search, and markdown support for writing new blog posts.",
    },
    {
      title: "Quiz Hero",
      description: "The Quiz Hero app is a user-friendly tool that allows users to easily take quiz for time limit in 60 seconds.",
      imgUrl: qhero,
      demoLink: "https://b7a7-quiz-hero-noman599033.netlify.app/",
      CodeLink: "https://github.com/Noman599033",
      techStack: ["JavaScript", "HTML5", "CSS3", "DOM API"],
      challenges: "Handling accurate countdown timer state and preventing multiple submissions after time expires.",
      futurePlans: "Add topic categories, difficulty levels, and a global leaderboard.",
    },

  ];

  const tsProjects = [
    {
      title: "World Cup Football",
      description: "A responsive real-time football tournament dashboard built with React 19, TypeScript, Vite, and Tailwind CSS 4, featuring live match updates, fixtures, group standings, top scorers, and a knockout-stage bracket.",
      imgUrl: wcfootball,
      demoLink: "https://world-cup-football-lilac.vercel.app/",
      CodeLink: "https://github.com/Noman599033/world_cup_football",
      techStack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4"],
      challenges: "Structuring strict TypeScript types for dynamic tournament brackets, group standings, and live match state updates.",
      futurePlans: "Add live WebSocket score feeds, team comparison stats, and match notifications.",
    },
  ];

  const othersProjects = [
    {
      title: "AI UNIVERSE HUB",
      description: "The AI UNIVERSE HUB app is a user-friendly tool that allows users to easily sort out the display",
      imgUrl: aihub,
      demoLink: "https://ai-universe-hub-noman033.netlify.app/",
      CodeLink: "https://github.com/Noman599033",
      techStack: ["JavaScript", "REST API", "Bootstrap", "HTML/CSS"],
      challenges: "Parsing nested API responses and handling missing fields gracefully in the detail modal.",
      futurePlans: "Add category filtering, favorites list, and side-by-side AI tool comparison.",
    },
    {
      title: "Justice",
      description: "The Justice web page is a user-friendly page that allows users to easily find the consultant.",
      imgUrl: justice,
      demoLink: "https://legal-solution-noman599033.netlify.app/",
      CodeLink: "https://github.com/Noman599033",
      techStack: ["HTML5", "CSS3", "Bootstrap / Tailwind"],
      challenges: "Creating a clean, trustworthy legal layout that remains fully responsive on mobile devices.",
      futurePlans: "Add an appointment booking form and live consultation scheduling.",
    },
  ];


  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Explore My Projects</h2>
                  <p>Embark on a journey through my meticulously crafted developer projects, spanning web applications, software solutions, and innovative creations, each reflecting my expertise and dedication to excellence.</p>
                  <Tab.Container id="projects-tabs" defaultActiveKey="first">
                    <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                      <Nav.Item>
                        <Nav.Link eventKey="first">PHP (Laravel)</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Javascript (React)</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">TypeScript</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="fourth">Others</Nav.Link>
                      </Nav.Item>

                    </Nav>
                    <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                      <Tab.Pane eventKey="first">
                        <Row>
                          {
                            phpProjects.map((phpProjects, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...phpProjects}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="second">
                        <Row>
                          {
                            jsProjects.map((jsProjects, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...jsProjects}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="third">
                        <Row>
                          {
                            othersProjects.map((othersProjects, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...othersProjects}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="fourth">
                        <Row>
                          {
                            tsProjects.map((tsProject, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...tsProject}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt=""></img>
    </section>
  )
}
