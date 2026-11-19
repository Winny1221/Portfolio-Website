// @flow strict

import React from 'react';
import Link from 'next/link';
import { BsCheck2Circle } from "react-icons/bs";
import { FaLaptopCode } from "react-icons/fa";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

function ProjectCard({ project, index }) {
  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-xl border bg-gradient-to-r to-[#0a0d37] w-full overflow-hidden shadow-2xl shadow-indigo-950/40">
      {/* Top Gradient Border */}
      <div className="flex flex-row">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[2px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>

      {/* Header bar */}
      <div className="px-4 lg:px-8 py-3.5 flex items-center justify-between border-b border-[#1b2c68]/60 bg-[#0e1430]/70 backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
          <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-2 font-mono text-xs text-gray-400">project_0{project.id}.tsx</span>
        </div>

        <div className="flex items-center gap-2">
          {project.category && (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#1b2347] text-[#16f2b3] border border-[#2d3a6d]">
              {project.category}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 lg:p-8 space-y-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl lg:text-2xl font-bold text-white tracking-wide">
              {project.name}
            </h3>
            <span className="text-xs px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-500/40 text-purple-300 font-medium flex items-center gap-1.5">
              <FaLaptopCode size={13} />
              {project.role}
            </span>
          </div>
          {project.tagline && (
            <p className="text-xs sm:text-sm text-[#16f2b3] font-medium mt-1">
              {project.tagline}
            </p>
          )}
        </div>

        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Highlights / Key Capabilities */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="rounded-lg bg-[#0b0f24] border border-[#1b2552] p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
              Key Engineering Highlights:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-300">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <BsCheck2Circle className="text-[#16f2b3] mt-0.5 flex-shrink-0" size={14} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Code representation footer & Tech Tags */}
        <div className="pt-2 border-t border-[#1b2552] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#171f46] text-amber-300 border border-[#2b3975]"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 px-3 py-1.5 rounded-lg transition-colors"
              >
                <span>Live Demo</span>
                <FiArrowUpRight size={14} />
              </Link>
            )}
            {project.code && (
              <Link
                href={project.code}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white bg-[#171f46] hover:bg-[#202b5e] border border-[#2b3975] px-3 py-1.5 rounded-lg transition-colors"
              >
                <FiGithub size={14} />
                <span>Code</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
