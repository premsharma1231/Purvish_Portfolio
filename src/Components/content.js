
import React, { useContext } from "react";
import "../App.css";
import "../index.css";

import "@fontsource/rubik-vinyl";
import "@fontsource/karla";
import "@fontsource/teko";

import { WebModeContext } from "./WebModeContext";
import { Link } from "react-router-dom";

const Content = () => {
  const { webMode } = useContext(WebModeContext);
  const isLight = webMode === "Light";

  return (
    <div
  id="typewriter"
  className={`home-page overflow-hidden ${
    webMode === "Light" ? "text-black" : "text-gray-300"
  } flex flex-col justify-center items-center text-center`}
>

      {/* Main Heading */}
      <span className="font-Teko font-extrabold text-3xl sm:text-5xl lg:text-6xl">
        HEY, WE'RE{" "}
        <span id="meraname" className="underline">
          APEX WORKS
        </span>
      </span>

      {/* Introduction */}
      <span className="font-Teko font-normal text-xl sm:text-3xl lg:text-4xl mt-1 lg:mt-2">
        Our Passion & Expertise: The Promotional Products Industry.
      </span>

      <span className="font-Teko font-normal text-xl sm:text-3xl lg:text-4xl mt-1 lg:mt-2">
        YOUR VIRTUAL ASSISTANT, BUSINESS SUPPORT & OPERATIONS PARTNER.
      </span>

      <span className="font-Teko font-normal text-xl sm:text-3xl lg:text-4xl mt-1 lg:mt-2">
        Your behind-the-scenes company who gets things done.
      </span>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-5 mt-8 lg:mt-10">

        <Link
          to="/Purvish_Portfolio/Services"
          className={`font-Karla font-bold text-lg px-10 py-3 rounded-full border-2
            transition-all duration-300 shadow-md hover:scale-105
            ${
              isLight
                ? "bg-black text-white border-black hover:bg-transparent hover:text-black"
                : "bg-white text-black border-white hover:bg-transparent hover:text-white"
            }`}
        >
          Services
        </Link>

        <Link
          to="/Purvish_Portfolio/LetsTalk"
          className={`font-Karla font-bold text-lg px-10 py-3 rounded-full border-2
            transition-all duration-300 shadow-md hover:scale-105
            ${
              isLight
                ? "bg-transparent text-black border-black hover:bg-black hover:text-white"
                : "bg-transparent text-white border-white hover:bg-white hover:text-black"
            }`}
        >
          Let's Connect
        </Link>

      </div>

    </div>
  );
};

export default Content;
