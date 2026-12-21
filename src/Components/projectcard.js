
import React from "react";
import Button from "./button";
import Tilt from "react-parallax-tilt";

function ProjectCard({
  title,
  description,
  GithubUrl,
  LiveUrl,
  urlToImage,
  languageUsed,
}) {
  return (
    <Tilt
      className="w-full h-full"
      perspective={2000}
      glareEnable={true}
      glareMaxOpacity={0}
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
    >
      <div className="card flex flex-col w-full h-full overflow-hidden rounded-xl bg-gray-300 text-center font-Karla shadow-lg transition-shadow duration-300 hover:shadow-2xl">

        {/* Project Image */}
        <div className="w-full h-52 sm:h-60 lg:h-64 overflow-hidden">
          <img
            src={urlToImage}
            alt={`${title} project preview`}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Project Details */}
        <div className="card-body flex flex-col flex-grow items-center justify-between p-4 sm:p-5">

          <div className="flex flex-col items-center">
            <h2 className="card-title pt-3 text-2xl lg:text-3xl font-bold font-kanit">
              {title}
            </h2>

            <p className="mt-2 text-sm font-semibold text-gray-700">
              {languageUsed}
            </p>

            <p className="mt-3 text-sm leading-6 text-gray-800">
              {description}
            </p>
          </div>

          {/* Project Links */}
          <div className="flex justify-between items-center gap-4 w-full mt-6">
            {GithubUrl && (
              <Button
                as="a"
                href={GithubUrl}
                filled
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </Button>
            )}

            {LiveUrl && (
              <Button
                as="a"
                href={LiveUrl}
                filled
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </Button>
            )}
          </div>

        </div>
      </div>
    </Tilt>
  );
}

export default ProjectCard;
