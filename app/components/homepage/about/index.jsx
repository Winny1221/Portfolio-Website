// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import { FaLaptopCode, FaRocket, FaShieldAlt } from "react-icons/fa";
import { BiNetworkChart } from "react-icons/bi";

function AboutSection() {
  const highlights = [
    {
      icon: <FaLaptopCode className="text-[#16f2b3]" size={20} />,
      title: "Modular Frontend Architecture",
      desc: "Component reusability, custom hooks, and scalable code organization."
    },
    {
      icon: <BiNetworkChart className="text-pink-400" size={20} />,
      title: "Advanced State Management",
      desc: "Robust state flow and caching via Redux Toolkit and Zustand."
    },
    {
      icon: <FaShieldAlt className="text-amber-400" size={20} />,
      title: "Enterprise Auth & Payments",
      desc: "End-to-end JWT / OTP auth flows and Stripe payment integrations."
    },
    {
      icon: <FaRocket className="text-purple-400" size={20} />,
      title: "Performance & UX Tuning",
      desc: "Lazy loading, code splitting, dynamic routing, and accessibility."
    }
  ];

  return (
    <div id="about" className="my-16 lg:my-28 relative">
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md tracking-wider">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[2px] w-8 bg-[#16f2b3]"></span>
            <p className="font-semibold text-[#16f2b3] text-sm md:text-base tracking-widest uppercase">
              Who I am
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Architecting modern, user-centric web applications with passion &amp; precision.
          </h2>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
            {personalData.description}
          </p>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-[#11152c]/80 border border-[#232946] hover:border-violet-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  {item.icon}
                  <h4 className="text-white text-xs sm:text-sm font-semibold">{item.title}</h4>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#1f223c]">
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-[#16f2b3]">3+</p>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-pink-400">15+</p>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Projects Built</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-purple-400">100%</p>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Clean Architecture</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center order-1 lg:order-2">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-[#16f2b3] opacity-30 group-hover:opacity-75 blur transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-2xl overflow-hidden border border-[#2e266a] bg-[#0d1224] p-2">
              <Image
                src={personalData.profile}
                width={360}
                height={360}
                alt={personalData.name}
                className="rounded-xl transition-all duration-700 object-cover hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;
