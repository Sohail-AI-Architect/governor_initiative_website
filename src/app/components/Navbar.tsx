"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/** Primary site navigation. Preserves original brand colors/layout while fixing invalid HTML and mobile overflow. */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const coreCourses = [
    { label: "Programming Fundamentals", href: "https://www.governorsindh.com/compulsory/1" },
    { label: "Web2 Using NextJS", href: "https://www.governorsindh.com/compulsory/2" },
    { label: "Earn as You Learn", href: "https://www.governorsindh.com/compulsory/3" },
  ];
  const advancedCourses = [
    { label: "Web 3 and Metaverse", href: "https://www.governorsindh.com/tracks/wmd/4" },
    { label: "Cloud-Native Computing", href: "https://www.governorsindh.com/tracks/cnc/4" },
    { label: "Artificial Intelligence (AI) and Deep Learning", href: "https://www.governorsindh.com/tracks/ai/4" },
    { label: "Ambient Computing and IoT", href: "https://www.governorsindh.com/tracks/iot/4" },
    { label: "Genomics and Bioinformatics", href: "https://www.governorsindh.com/tracks/gbs/4" },
    { label: "Network Programmability and Automation", href: "https://www.governorsindh.com/tracks/npa/4" },
  ];

  return (
    <header className="relative z-20 w-full bg-[#044E83] text-white">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3 md:gap-6">
          <Link href="/" aria-label="Governor Sindh Initiative home" className="shrink-0">
            <Image src="/images/logo.png" alt="Governor Sindh Initiative logo" width={90} height={90} className="h-[56px] w-[56px] md:h-[70px] md:w-[70px]" priority />
          </Link>
          <p className="hidden text-center text-[18px] leading-snug text-blue-200 lg:block xl:text-[23px]">
            Tuition Free Education Program on Latest Technologies
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded border border-blue-200 px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>

        <nav id="main-nav" className={`${open ? "block" : "hidden"} absolute left-0 top-full w-full bg-[#044E83] px-4 pb-4 md:static md:block md:w-auto md:p-0`}>
          <ul className="flex flex-col gap-3 pt-2 text-[16px] md:flex-row md:items-center md:gap-4 md:pt-0">
            <li><Link href="/" className="hover:text-blue-200" onClick={() => setOpen(false)}>Home</Link></li>
            <li><Link href="/apply" className="hover:text-blue-200" onClick={() => setOpen(false)}>Apply</Link></li>
            <li><Link href="/jobs" className="hover:text-blue-200" onClick={() => setOpen(false)}>Jobs</Link></li>
            <li><Link href="/result" className="hover:text-blue-200" onClick={() => setOpen(false)}>Result</Link></li>
            <li className="relative">
              <button
                type="button"
                className="flex items-center gap-2 hover:text-blue-200"
                aria-expanded={coursesOpen}
                aria-haspopup="true"
                onClick={() => setCoursesOpen((v) => !v)}
              >
                Courses <span aria-hidden="true" className="text-xs">▼</span>
              </button>
              {coursesOpen && (
                <div className="mt-2 w-full min-w-[260px] rounded-md border border-blue-200 bg-white text-black shadow-lg md:absolute md:right-0 md:mt-3">
                  <div className="px-4 py-2 text-[16px] font-bold text-[#044E83]">Core Courses</div>
                  {coreCourses.map((c) => (
                    <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100" onClick={() => { setCoursesOpen(false); setOpen(false); }}>
                      {c.label}
                    </a>
                  ))}
                  <hr className="my-1 border-slate-200" />
                  <div className="px-4 py-2 text-[16px] font-bold text-[#044E83]">Advanced Courses</div>
                  {advancedCourses.map((c) => (
                    <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100" onClick={() => { setCoursesOpen(false); setOpen(false); }}>
                      {c.label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>
      </div>
      <div className="px-4 pb-3 text-center text-[15px] text-blue-200 lg:hidden">
        Tuition Free Education Program on Latest Technologies
      </div>
    </header>
  );
};

export default Navbar;
