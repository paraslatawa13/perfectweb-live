
import React from "react";
import { Link } from "react-router-dom";
import sideShape from "../assets/images/sideshape.webp";
import webDevelopment from "../assets/images/Home/Web-Development.svg";
import uiuxDesign from "../assets/images/Home/ui-ux-design.svg";
import digitalMarketing from "../assets/images/Home/digital-marketing.svg";
import appDevelopement from "../assets/images/Home/app-Developement.svg";
import service1 from "../assets/images/Home/stack-img.png";
import service2 from "../assets/images/Home/stack-img2.png";
import service3 from "../assets/images/Home/stack-img.png";
import service4 from "../assets/images/Home/stack-img.png";
import MotionDiv from "../components/MotionDiv";

const servicesData = [
  {
    id: 1,
    title: "AI Code Review & Rescue",
    description:
      "A ten-year engineering partner for web, mobile, automation and AI - and an AI-accelerated way of building, so your product ships faster and costs less to get there.",
    cta: "Get your code reviewed",
    link: "/aicoderescue",
    img: webDevelopment,
    rightImg: service1,
  },
  {
    id: 2,
    title: "Software built with AI, done right",
    description:
      "We build with the same AI tools - deliberately, with our own process wrapped around them so you get something fast to ship, cheaper to build, and easy to extend later.",
    cta: "See how we build",
    link: "/b2b-partners",
    img: uiuxDesign,
    rightImg: service2,
  },
  {
    id: 3,
    title: "Agentic AI & Automation",
    description:
      "Workflows and AI agents that take on multi-step work - follow-ups, triage, reporting - and hand off to your team where judgment is needed. Add RAG, and they answer from your own documents, with sources.",
    cta: "See Agentic AI",
    link: "/capabilities#agentic-ai-rag",
    img: digitalMarketing,
    rightImg: service3,
  },
  {
    id: 4,
    title: "Machine Learning models",
    description:
      "Models trained on your data to predict demand, recommend, match, score risk and personalize - with deep learning where images, text or speech are involved.",
    cta: "See ML Services",
    link: "/capabilities#machine-learning",
    img: appDevelopement,
    rightImg: service4,
  },
];

// Accent colour per card (matches its icon).
const ACCENTS = ["#ff7a1a", "#22a95a", "#14b3a6", "#e0a100"];

const StackServicesComponent = () => {
  return (
    <div className="stackServicesComponents">
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="header-main mb-5">
            <MotionDiv type="fadeInUp">
              <h2>
                From Concept to Completion Our
                <span className="fw-bold"> Full-Stack Services</span>
              </h2>
              <hr />
            </MotionDiv>
          </div>
        </div>

        <div className="row align-items-stretch">
          {/* LEFT: service boxes */}
          <div className="col-lg-7 col-12">
            <div className="fs-grid">
              {servicesData.map((service, i) => (
                <Link
                  to={service.link}
                  className="fs-card"
                  key={service.id}
                  style={{ "--fs-accent": ACCENTS[i % ACCENTS.length] }}
                >
                  <span className="fs-icon">
                    <img src={service.img} alt="" aria-hidden="true" />
                  </span>
                  <h3 className="fs-title">{service.title}</h3>
                  <p className="fs-desc">{service.description}</p>
                  <span className="fs-cta">
                    {service.cta}
                    <i className="fa fa-arrow-right" aria-hidden="true"></i>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT: video */}
          <div className="col-lg-5 col-12 stack-right-image fs-media">
            <MotionDiv type="fadeInLeft">
              <video
                className="services-video"
                src="https://www.pexels.com/download/video/7272375/"
                poster={service1}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
            </MotionDiv>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-12">
            <div className="side-circle-image">
              <img
                src={sideShape}
                alt="Side Circle"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StackServicesComponent;



