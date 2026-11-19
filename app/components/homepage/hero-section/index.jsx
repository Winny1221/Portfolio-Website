// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { RiContactsFill } from "react-icons/ri";
import { FiArrowUpRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-6 lg:py-14">
      <Image
        src="/hero.svg"
        alt="Hero Background"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10 opacity-70"
        priority
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-10 w-full">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-12 lg:pt-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 text-[#16f2b3] text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16f2b3] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16f2b3]"></span>
            </span>
            <span>Available for Full-Time & Contract Roles</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight text-white md:text-4xl lg:text-[2.85rem] lg:leading-[3.5rem]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-[#16f2b3] bg-clip-text text-transparent">
              {personalData.name}
            </span>
            <br />
            <span className="text-gray-200 text-2xl md:text-3xl lg:text-[2.2rem] font-semibold">
              Senior Frontend Developer
            </span>
          </h1>

          <p className="mt-5 text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
            Specialized in crafting scalable, responsive, and high-performance web applications using{" "}
            <span className="text-[#16f2b3] font-medium">React.js</span>,{" "}
            <span className="text-purple-400 font-medium">Next.js</span>, and{" "}
            <span className="text-pink-400 font-medium">TypeScript</span>. Proven experience building complex role-based dashboards, Stripe payment systems, and real-time platforms.
          </p>

          {/* Quick Stats Pill */}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="px-3 py-1 rounded-md bg-[#1a1443]/60 border border-[#2e266a] text-xs text-gray-300 flex items-center gap-1.5">
              <HiSparkles className="text-amber-400" /> 3+ Years Experience
            </div>
            <div className="px-3 py-1 rounded-md bg-[#1a1443]/60 border border-[#2e266a] text-xs text-gray-300">
              ⚡ Scalable State (Redux / Zustand)
            </div>
            <div className="px-3 py-1 rounded-md bg-[#1a1443]/60 border border-[#2e266a] text-xs text-gray-300">
              🛡️ JWT Auth & Stripe Payments
            </div>
          </div>

          {/* Social Links */}
          <div className="my-8 flex items-center gap-5">
            <Link
              href={personalData.github}
              target="_blank"
              aria-label="GitHub"
              className="transition-all text-gray-400 hover:text-pink-500 hover:scale-125 duration-300"
            >
              <BsGithub size={28} />
            </Link>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              aria-label="LinkedIn"
              className="transition-all text-gray-400 hover:text-[#16f2b3] hover:scale-125 duration-300"
            >
              <BsLinkedin size={28} />
            </Link>
            <Link
              href={personalData.facebook}
              target="_blank"
              aria-label="Facebook"
              className="transition-all text-gray-400 hover:text-blue-500 hover:scale-125 duration-300"
            >
              <FaFacebook size={28} />
            </Link>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600 shadow-lg shadow-purple-500/20"
            >
              <button className="px-5 md:px-7 py-3 md:py-3.5 bg-[#0d1224] rounded-full border-none text-center text-xs md:text-sm font-semibold uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out flex items-center gap-2 hover:gap-3">
                <span>Contact Me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <Link
              href="#projects"
              className="flex items-center gap-2 rounded-full border border-[#16f2b3]/40 bg-[#16f2b3]/10 hover:bg-[#16f2b3]/20 px-5 md:px-7 py-3 md:py-3.5 text-center text-xs md:text-sm font-semibold uppercase tracking-wider text-[#16f2b3] transition-all duration-200"
            >
              <span>View Projects</span>
              <FiArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Code Visual Card */}
        <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-xl border bg-gradient-to-r to-[#0a0d37] shadow-2xl shadow-indigo-950/50">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <span className="text-xs font-mono text-gray-400">developer.ts</span>
          </div>
          <div className="overflow-x-auto border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-6">
            <code className="font-mono text-xs md:text-sm leading-relaxed block">
              <div>
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">seniorDeveloper</span>
                <span className="mr-2 text-pink-500">:</span>
                <span className="mr-2 text-teal-400">DeveloperProfile</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                <span className="text-gray-400">&apos;</span>
                <span className="text-amber-300">Waleed Kashif</span>
                <span className="text-gray-400">&apos;,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">role:</span>
                <span className="text-gray-400">&apos;</span>
                <span className="text-[#16f2b3]">Senior Frontend Developer</span>
                <span className="text-gray-400">&apos;,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">location:</span>
                <span className="text-gray-400">&apos;</span>
                <span className="text-amber-300">Lahore, Pakistan</span>
                <span className="text-gray-400">&apos;,</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-white">skills:</span>
                <span className="text-gray-400"> [</span>
                <span className="text-amber-300">&apos;React.js&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;Next.js&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;TypeScript&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;Redux&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;Zustand&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;TailwindCSS&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;Firebase&apos;</span>
                <span className="text-gray-400">, </span>
                <span className="text-amber-300">&apos;Stripe&apos;</span>
                <span className="text-gray-400">],</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">passion:</span>
                <span className="text-gray-400">&apos;</span>
                <span className="text-cyan-300">Building scalable, accessible &amp; intuitive web apps</span>
                <span className="text-gray-400">&apos;,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">hardWorker:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">problemSolver:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-green-400">hireable:</span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">{'() {'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-orange-400">return</span>
                <span className="text-gray-400">(</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">5</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-gray-400">);</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 text-gray-400">{'}'}</span>
              </div>
              <div>
                <span className="text-gray-400">{'};'}</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
