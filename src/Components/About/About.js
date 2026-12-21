import React, { useEffect, useRef, useState, useContext } from "react";
import Button from "../button";
import { faBootstrap, faCss, faFigma, faHtml5, faJs, faReact } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Education from './Education';
import Github from "./Githubcalendar";
import FooterForAll from "../FooterForAll";
import { WebModeContext } from "../WebModeContext"; // ✅ Import Context
import { faFileExcel } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import "../../portfolio-links.scss";

const skill = [
  {name: "HTML"},
  {name: "CSS"},
  {name: "JavaScript"},
  {name: "React JS"},
  {name: "Bootstrap 5"},
  {name: "Tailwind CSS"},
  {name: "Figma"},
  {name: "Excel"},
  {name: "C"},
  {name: "C++"},
  {name: "Salesforce"},
  {name: "Tally"},
  // {name: "SAGE (CRM)"},
  // {name: "PROMO (CRM)"},
  // {name: "ESSENT (CRM)"},
];

const SkillsSection = ({ webMode }) => (
  <section className="w-full px-4 py-0 sm:px-6 lg:px-10">
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-12 text-center">
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.25em] ${
            webMode === "Light" ? "text-gray-500" : "text-gray-400"
          }`}
        >
          What we work with
        </p>

        <h1
          className={`text-4xl font-bold tracking-wide sm:text-5xl ${
            webMode === "Light" ? "text-gray-900" : "text-white"
          }`}
        >
          Tech Skills
        </h1>

        <p
          className={`mx-auto mt-4 max-w-xl text-base leading-7 ${
            webMode === "Light" ? "text-gray-600" : "text-gray-300"
          }`}
        >
          A selection of technologies and tools I use to create, analyse, and improve digital experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skill.map((skill, index) => (
          <div
            key={skill}
            className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
              webMode === "Light"
                ? "border-slate-900/10 bg-white/45 shadow-sm hover:border-slate-900/20 hover:bg-white/75 hover:shadow-xl"
                : "border-white/10 bg-white/5 hover:border-cyan-200/30 hover:bg-white/10"
            }`}
          >
            {/* Decorative background glow */}
            <div
              className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-all duration-300 group-hover:scale-150 ${
                webMode === "Light"
                  ? "bg-cyan-200/30"
                  : "bg-cyan-200/10"
              }`}
            />

            <div className="relative flex items-center gap-4">
              {/* Number badge */}
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-Teko text-xl font-bold transition-transform duration-300 group-hover:rotate-6 ${
                  webMode === "Light"
                    ? "bg-slate-900 text-cyan-100"
                    : "bg-cyan-100 text-slate-900"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Skill name */}
              <div className="min-w-0">
                <h3
                  className={`font-Teko text-2xl font-bold leading-none ${
                    webMode === "Light"
                      ? "text-slate-900"
                      : "text-white"
                  }`}
                >
                  {skill.name}
                </h3>

                <p
                  className={`mt-2 text-xs uppercase tracking-widest ${
                    webMode === "Light"
                      ? "text-slate-500"
                      : "text-slate-400"
                  }`}
                >
                  Skill
                </p>
              </div>
            </div>

            {/* Bottom accent line */}
            <div
              className={`relative mt-5 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full ${
                webMode === "Light"
                  ? "bg-slate-900"
                  : "bg-cyan-200"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);
const language = [
  { name: "English"},
  { name: "Hindi"},
  { name: "Gujarati"},
  { name: "Mewari"},
  { name: "Italian"}
];

const LanguageSection = ({ webMode }) => (
  <section className="w-full px-5 py-16 sm:px-8 lg:px-12">
    <div className="mx-auto w-full max-w-6xl">

      {/* Section heading */}
      <div className="mb-12 text-center">
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.3em] ${
            webMode === "Light" ? "text-slate-500" : "text-slate-300"
          }`}
        >
          Communication
        </p>

        <h1
          className={`font-Teko text-5xl font-bold tracking-wide sm:text-6xl ${
            webMode === "Light" ? "text-slate-900" : "text-white"
          }`}
        >
          Languages We Know
        </h1>

        <p
          className={`mx-auto mt-4 max-w-xl text-base leading-7 ${
            webMode === "Light" ? "text-slate-600" : "text-slate-300"
          }`}
        >
          Languages that help me connect and communicate with people from
          different backgrounds.
        </p>
      </div>

      {/* Languages grid */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {language.map((item, index) => (
          <div
            key={item.name}
            className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
              webMode === "Light"
                ? "border-slate-900/10 bg-white/45 shadow-sm hover:border-slate-900/20 hover:bg-white/75 hover:shadow-xl"
                : "border-white/10 bg-white/5 hover:border-cyan-200/30 hover:bg-white/10"
            }`}
          >
            {/* Decorative glow */}
          <div
            className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-all duration-300 group-hover:scale-150 ${
              webMode === "Light"
                ? "bg-cyan-200/30"
                : "bg-cyan-200/10"
            }`}
          />

          <div className="relative flex items-center gap-4">
            {/* Number badge */}
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-Teko text-xl font-bold transition-transform duration-300 group-hover:rotate-6 ${
                webMode === "Light"
                  ? "bg-slate-900 text-cyan-100"
                  : "bg-cyan-100 text-slate-900"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* Language name */}
            <div>
              <h3
                className={`font-Teko text-2xl font-bold leading-none ${
                  webMode === "Light"
                    ? "text-slate-900"
                    : "text-white"
                }`}
              >
                {item.name}
              </h3>

              <p
                className={`mt-2 text-xs uppercase tracking-widest ${
                  webMode === "Light"
                    ? "text-slate-500"
                    : "text-slate-400"
                }`}
              >
                Language
              </p>
            </div>
          </div>

            {/* Accent line */}
          <div
            className={`relative mt-6 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-full ${
              webMode === "Light"
                ? "bg-slate-900"
                : "bg-cyan-200"
            }`}
          />
        </div>
        ))}
      </div>
    </div>
  </section>
);


function About(){
      const { webMode, toggleMode } = useContext(WebModeContext); // ✅ Use WebModeContext
    useEffect(() => {
        localStorage.setItem("NavBarText", "ABOUT");
      }, ["ABOUT"]);
    document.body.style.overflowX = "hidden";
    document.body.style.overflowY = "scroll";
  return(
    <>
    <div className="w-full flex flex-col items-center justify-center ml-0 lg:ml-8">

  {/* Personal Information - Two Columns */}
  {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 font-Karla w-full max-w-3xl justify-items-center">


    <div className="flex flex-col text-left">
      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        Birthday: <span className="font-normal">14 July 2005</span>
      </p>

      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        Email: <span className="font-normal">premsharma786zx@gmail.com</span>
      </p>

      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        Phone: <span className="font-normal">+91 9879959544</span>
      </p>
    </div>


    <div className="flex flex-col text-left">
      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        Age: <span className="font-normal">21</span>
      </p>

      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        Degree: <span className="font-normal">BCA Graduated</span>
      </p>

      <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 lg:w-72 py-2 font-bold text-xs lg:text-base`}>
        City: <span className="font-normal">Udaipur, Rajasthan</span>
      </p>
    </div>

  </div> */}

  {/* Team & Clients - Centered Below */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-6 lg:gap-12 mt-8 font-Karla">

    <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 py-2 text-center font-bold text-lg lg:text-lg`}>
      Team: <span className="font-normal">9 People</span>
    </p>

    <p className={`border-b-2 ${webMode === "Light" ? "border-slate-900 text-DarkColor" : "border-gray-600 text-gray-300"} w-60 py-2 text-center font-bold text-lg lg:text-lg`}>
      Clients: <span className="font-normal">6 Clients</span>
    </p>

  </div>

  <div className="portfolio-links">

  <div className="portfolio-links__header">
    <p className="portfolio-links__eyebrow">Explore my work</p>
    <h2>Documents &amp; Credentials</h2>
    <p>
      Certificates our employees have!
    </p>
  </div>

  <div className="portfolio-links__primary">
    <Button
      as={Link}
      to="/Purvish_Portfolio/LetsTalk"
      className="portfolio-button portfolio-button--primary"
    >
      Let's Work Together?
    </Button>
  </div>

  <div className="portfolio-links__grid">

    <section className="portfolio-card">
      <div className="portfolio-card__heading">
        <span className="portfolio-card__number">01</span>
        <div>
          <h3>My CVs</h3>
          <p>Download my professional profiles</p>
        </div>
      </div>

      <div className="portfolio-card__buttons">
        <Button
          as="a"
          href="https://drive.google.com/file/d/1Ltn0mcBs7iLcRrqYRuhFNcrkcCn9E1pU/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          Download CV
        </Button>

        <Button
          as="a"
          href="https://drive.google.com/file/d/1WiBNoT8L2wqiL-YLN1Pjn5mdoFSzXsDi/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          Download EuroPass CV
        </Button>
      </div>
    </section>

    <section className="portfolio-card">
      <div className="portfolio-card__heading">
        <span className="portfolio-card__number">02</span>
        <div>
          <h3>Certificates</h3>
          <p>Explore my professional learning</p>
        </div>
      </div>

      <div className="portfolio-card__buttons">
        <Button
          as="a"
          href="https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_68b3f3a8457ff98b46588fa7_1757414410676_completion_certificate.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          Data Analyst Certificate
        </Button>

        <Button
          as="a"
          href="https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_68b3f3a8457ff98b46588fa7_1758188133934_completion_certificate.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          Cyber Security Certificate
        </Button>
      </div>
    </section>

    <section className="portfolio-card portfolio-card--wide">
      <div className="portfolio-card__heading">
        <span className="portfolio-card__number">03</span>
        <div>
          <h3>Work with me</h3>
          <p>Interested in hiring me for promotional work?</p>
        </div>
      </div>

      <a
        href="https://drive.google.com/file/d/1LOnv0cSaL1MFsALaLIZQPiuSyRBTcxD9/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-quotation"
      >
        <span>Download my promotional quotation</span>
        <span className="portfolio-quotation__arrow">↗</span>
      </a>
    </section>

    <section className="portfolio-card portfolio-card--wide">
      <div className="portfolio-card__heading">
        <span className="portfolio-card__number">04</span>
        <div>
          <h3>Online courses</h3>
          <p>View my additional areas of study</p>
        </div>
      </div>

      <div className="portfolio-card__buttons">
        <Button
          as="a"
          href="https://coursera.org/share/6306b06fa034a869cc92ab1b765a267e"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          Data Structures &amp; Algorithms
        </Button>

        <Button
          as="a"
          href="https://coursera.org/share/f06c7fb5222225110e2641e937939417"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-button"
        >
          AI Strategy &amp; Governance
        </Button>
      </div>
    </section>

  </div>
</div>



    <div className="text-center mt-8">

    <SkillsSection webMode={webMode} />
    <LanguageSection webMode={webMode} />

    {/* <div className="flex flex-col justify-center items-center mt-16">
        <span className={`${webMode === "Light" ? " text-DarkColor" : "text-gray-300"} font-Bungee text-lg lg:text-2xl underline`}>Github Streak Statistics</span>
        <img className="mt-5 w-11/12 lg:w-10/12" src="https://streak-stats.demolab.com/?user=premsharma1231" alt="Unable to Fetch Image" />
    </div> */}
    </div>
        {/* <Github/> */}
        {/* <Education/> */}
        <FooterForAll/>
    </div>
    </>
)
}

export default About;