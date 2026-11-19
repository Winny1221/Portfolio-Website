"use client";

import { useState } from 'react';
import { projectsData } from '@/utils/data/projects-data';
import ProjectCard from './project-card';
import { FiLayers } from 'react-icons/fi';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Green Tech & Enterprise',
    'EdTech & Management',
    'SaaS & Operations',
    'E-Commerce & Social',
    'E-Commerce & FinTech'
  ];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div id='projects' className="relative z-50 my-16 lg:my-28">
      {/* Decorative Blur */}
      <div className="w-[120px] h-[120px] bg-violet-500/20 rounded-full absolute -top-8 left-10 filter blur-3xl opacity-50 pointer-events-none"></div>

      {/* Section Header */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center my-6 lg:py-8">
        <div className="flex items-center">
          <span className="w-16 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white px-5 py-2 text-lg sm:text-xl font-semibold rounded-md uppercase tracking-wider">
            Featured Projects
          </span>
          <span className="w-16 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
        <p className="text-gray-400 text-xs sm:text-sm mt-3 text-center max-w-lg">
          Showcasing real-world enterprise applications, high-performance dashboards, and modern full-featured platforms.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 px-2">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-purple-900/40 border border-transparent'
                : 'bg-[#11152c] text-gray-400 hover:text-white border border-[#21274a] hover:border-violet-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects List */}
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        {filteredProjects.map((project, index) => (
          <div
            id={`project-card-${project.id}`}
            key={project.id}
            className="w-full transform transition-all duration-300 hover:-translate-y-1"
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
