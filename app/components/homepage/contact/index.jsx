// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook } from 'react-icons/fa';
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from './contact-form';

function ContactSection() {
  return (
    <div id="contact" className="my-16 lg:my-28 relative text-white">
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md tracking-wider">
          CONTACT
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="flex justify-center -translate-y-[1px] mb-8">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <ContactForm />

        <div className="lg:pl-6 flex flex-col justify-between h-full">
          <div>
            <div className="mb-6">
              <span className="text-[#16f2b3] text-sm font-semibold tracking-widest uppercase">
                Get in Touch
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                Let&apos;s Build Something Amazing Together
              </h3>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                Whether you have an upcoming project, are looking to expand your frontend engineering team, or want to discuss scalable web architectures, feel free to reach out.
              </p>
            </div>

            <div className="flex flex-col gap-5 my-6">
              <a
                href={`mailto:${personalData.email}`}
                className="group p-3.5 rounded-xl bg-[#11162e] border border-[#232948] hover:border-[#16f2b3]/50 transition-all duration-300 flex items-center gap-4"
              >
                <div className="p-2.5 rounded-lg bg-[#162145] text-[#16f2b3] group-hover:scale-110 transition-transform">
                  <MdAlternateEmail size={22} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Email Address</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#16f2b3] transition-colors break-all">
                    {personalData.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${personalData.phone}`}
                className="group p-3.5 rounded-xl bg-[#11162e] border border-[#232948] hover:border-[#16f2b3]/50 transition-all duration-300 flex items-center gap-4"
              >
                <div className="p-2.5 rounded-lg bg-[#162145] text-[#16f2b3] group-hover:scale-110 transition-transform">
                  <IoMdCall size={22} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Phone &amp; WhatsApp</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#16f2b3] transition-colors">
                    {personalData.phone}
                  </p>
                </div>
              </a>

              <div className="p-3.5 rounded-xl bg-[#11162e] border border-[#232948] flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-[#162145] text-[#16f2b3]">
                  <CiLocationOn size={22} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="text-sm sm:text-base font-medium text-white">
                    {personalData.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
              Connect on Social Platforms
            </p>
            <div className="flex items-center gap-4">
              <Link
                target="_blank"
                href={personalData.github}
                aria-label="GitHub Profile"
                className="p-3 rounded-full bg-[#161d3e] text-gray-300 hover:text-pink-500 hover:bg-[#202854] hover:scale-110 transition-all border border-[#283262]"
              >
                <IoLogoGithub size={24} />
              </Link>
              <Link
                target="_blank"
                href={personalData.linkedIn}
                aria-label="LinkedIn Profile"
                className="p-3 rounded-full bg-[#161d3e] text-gray-300 hover:text-[#16f2b3] hover:bg-[#202854] hover:scale-110 transition-all border border-[#283262]"
              >
                <BiLogoLinkedin size={24} />
              </Link>
              <Link
                target="_blank"
                href={personalData.facebook}
                aria-label="Facebook Profile"
                className="p-3 rounded-full bg-[#161d3e] text-gray-300 hover:text-blue-500 hover:bg-[#202854] hover:scale-110 transition-all border border-[#283262]"
              >
                <FaFacebook size={24} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
