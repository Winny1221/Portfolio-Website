import { GoogleTagManager } from '@next/third-parties/google';
import { Inter } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/footer';
import Navbar from './components/navbar';
import './css/card.scss';
import './css/globals.scss';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Waleed Kashif | Senior Frontend Developer & React Specialist',
  description: 'Portfolio of Waleed Kashif - Senior Frontend Developer specializing in React.js, Next.js, TypeScript, Redux, Zustand, scalable UI architecture, and modern payment integrations.',
  keywords: [
    'Waleed Kashif',
    'React Developer',
    'Frontend Developer',
    'Senior Frontend Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Lahore React Developer',
    'Web Developer Portfolio'
  ],
  authors: [{ name: 'Waleed Kashif' }],
  creator: 'Waleed Kashif',
  openGraph: {
    title: 'Waleed Kashif | Senior Frontend Developer & React Specialist',
    description: 'Senior Frontend Developer specialized in React.js, Next.js, and TypeScript architectures.',
    type: 'website',
    locale: 'en_US',
  }
};

export default function RootLayout({ children }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM;

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0d1224] text-white selection:bg-[#16f2b3] selection:text-[#0d1224]`}>
        <ToastContainer theme="dark" position="bottom-right" />
        <main className="min-h-screen relative mx-auto px-4 sm:px-8 lg:max-w-[72rem] xl:max-w-[80rem] 2xl:max-w-[92rem]">
          <Navbar />
          {children}
        </main>
        <Footer />
        {gtmId && <GoogleTagManager gtmId={gtmId} />}
      </body>
    </html>
  );
}
