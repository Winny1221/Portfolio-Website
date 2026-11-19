// @flow strict
import Image from "next/image";
import { educations } from "@/utils/data/educations";
import { FaGraduationCap } from "react-icons/fa";
import { HiOutlineCalendar, HiOutlineAcademicCap } from "react-icons/hi2";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import studyLottie from '/public/lottie/study.json';

function Education() {
  return (
    <div id="education" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Background Decoration"
        width={1572}
        height={795}
        className="absolute top-0 -z-10 opacity-60"
      />

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-6 lg:py-8">
        <div className="flex items-center">
          <span className="w-16 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white px-5 py-2 text-lg sm:text-xl font-semibold rounded-md uppercase tracking-wider">
            Education
          </span>
          <span className="w-16 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="flex justify-center items-start lg:sticky lg:top-24">
            <div className="w-full max-w-md">
              <AnimationLottie animationPath={studyLottie} />
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {educations.map((education) => (
                <GlowCard key={education.id} identifier={`education-${education.id}`}>
                  <div className="p-4 sm:p-5 relative text-white">
                    <Image
                      src="/blur-23.svg"
                      alt="Glow Overlay"
                      width={1080}
                      height={200}
                      className="absolute bottom-0 left-0 opacity-70 pointer-events-none"
                    />

                    <div className="flex items-center justify-between border-b border-[#222744] pb-3 mb-3">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-[#16f2b3] font-medium">
                        <HiOutlineCalendar size={16} />
                        <span>{education.duration}</span>
                      </div>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#1b2347] text-purple-300 border border-[#2d3a6d]">
                        Degree
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-[#161d3f] border border-[#2c3668] text-violet-400 mt-1 flex-shrink-0">
                        <FaGraduationCap size={24} />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                          {education.title}
                        </h3>
                        <p className="text-sm font-medium text-pink-400 flex items-center gap-1.5 mt-0.5">
                          <HiOutlineAcademicCap size={17} />
                          <span>{education.institution}</span>
                        </p>
                        {education.description && (
                          <p className="mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed">
                            {education.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
