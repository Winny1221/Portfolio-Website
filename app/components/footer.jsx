// @flow strict
import Link from 'next/link';
import { personalData } from '@/utils/data/personal-data';
import { BsGithub, BsLinkedin } from 'react-icons/bs';
import { FaFacebook } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="relative border-t bg-[#0a0e1c] border-[#222744] text-white mt-16">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-8 lg:py-10">
        <div className="flex justify-center -z-10">
          <div className="absolute top-0 h-[1px] w-2/3 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Crafted with passion by{' '}
              <span className="text-[#16f2b3] font-semibold">{personalData.name}</span>
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              React.js Developer • Senior Frontend Specialist • Lahore, Pakistan
            </p>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href={personalData.github}
              target="_blank"
              aria-label="GitHub"
              className="text-gray-400 hover:text-pink-500 transition-colors"
            >
              <BsGithub size={20} />
            </Link>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-[#16f2b3] transition-colors"
            >
              <BsLinkedin size={20} />
            </Link>
            <Link
              href={personalData.facebook}
              target="_blank"
              aria-label="Facebook"
              className="text-gray-400 hover:text-blue-500 transition-colors"
            >
              <FaFacebook size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
