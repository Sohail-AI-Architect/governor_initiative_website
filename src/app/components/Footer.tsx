import React from "react";
import Link from "next/link";
import { CiFacebook, CiYoutube, CiLinkedin, CiMail } from "react-icons/ci";
import { FaInstagram, FaGithub } from "react-icons/fa";

/** Site footer (original content and visual style preserved). */
const Footer = () => {
  return (
    <footer className="fb flex-wrap gap-8 bg-slate-200 px-6 py-6">
      <div>
        <h2 className="mb-4 mt-5 text-[22px] font-bold">Core Courses</h2>
        <ul>
          <li className="mb-2">Programming Fundamentals</li>
          <li className="mb-2">Web2 Using NextJS</li>
          <li className="mb-2">Earn as You Learn</li>
        </ul>
      </div>
      <div>
        <h2 className="mb-4 mt-5 text-[22px] font-bold">Advanced Courses</h2>
        <ul>
          <li className="mb-2">Web 3 and Metaverse</li>
          <li className="mb-2">Cloud-Native Computing</li>
          <li className="mb-2">Artificial Intelligence (AI) and Deep Learning</li>
          <li className="mb-2">Ambient Computing and IoT</li>
          <li className="mb-2">Genomics and Bionformatics </li>
          <li className="mb-2">Network Programmability and Automation</li>
        </ul>
      </div>
      <div>
        <h2 className="mb-4 mt-5 text-[22px] font-bold">Social Links</h2>
        <ul className="flex gap-2">
          <li className="mb-2 text-[25px] text-blue-700">
            <Link href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <CiFacebook />
            </Link>
          </li>
          <li className="mb-2 text-[25px] text-red-500">
            <Link href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <CiYoutube />
            </Link>
          </li>
          <li className="mb-2 text-[25px] text-blue-700">
            <Link href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <CiLinkedin />
            </Link>
          </li>
          <li className="mb-2 text-[25px] text-orange-500">
            <Link href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </Link>
          </li>
          <li className="mb-2 text-[25px] text-black-700">
            <Link href="https://github.com/iqrasohailwithcode" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </Link>
          </li>
        </ul>
        <a className="flex gap-2 text-[16px] text-blue-600 underline" href="mailto:sohailmahum8@gmail.com">
          <CiMail className="mb-2 text-[25px] text-blue-700" />
          sohailmahum8@gmail.com
        </a>
      </div>
    </footer>
  );
};

export default Footer;
