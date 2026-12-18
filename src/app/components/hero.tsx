import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";

/** Home hero section (original visual design preserved). */
const Hero = () => {
  return (
    <div
      className="relative z-0 w-full overflow-hidden bg-cover"
      style={{ backgroundImage: "url(/images/bg.png)" }}
    >
      <Navbar />

      {/* Overlay for readability over the background image. */}
      <div className="absolute inset-0 -z-30 h-full w-full bg-zinc-100 bg-opacity-80"></div>

      {/* Content */}
      <div className="z-10 flex h-full flex-col items-center justify-end gap-6 px-4 text-center md:flex-row md:items-end md:px-8">
        <div className="max-w-full md:max-w-[52%]">
          <h1 className="pt-10 text-[40px] font-bold text-[#044E83] md:pt-[100px] md:text-[50px]">Governor Sindh</h1>
          <h2 className="text-left text-[28px] text-[#044E83] md:pl-[10px] md:text-[35px]">Kamran Khan Tessori</h2>
          <div className="mb-[20px]">
            <h3 className="mt-[20px] text-left text-[24px] font-extrabold text-[#2EB6E8] md:pl-[10px] md:text-[30px]">Certified Cloud</h3>
            <h3 className="text-left text-[24px] font-extrabold text-[#2EB6E8] md:pl-[10px] md:text-[30px]">Applied Generative AI</h3>
            <h3 className="text-left text-[24px] font-extrabold text-[#2EB6E8] md:pl-[10px] md:text-[30px]">Engineer (GenEng)</h3>
          </div>
          <div className="md:pl-[10px]">
            <p className="text-left text-[20px] font-extrabold text-[#044E83]">Earn up to 55.000 / month</p>
            <p className="text-left text-[20px] font-extrabold text-[#044E83]">
              Now admissions are open in <br />
              Hyderabad
            </p>
          </div>
          <br />
          <div className="mb-[40px] flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-10 md:mb-[90px]">
            <Link
              href="/apply"
              className="w-[150px] rounded-lg bg-[#044E83] p-3 text-center text-[15px] font-bold text-white"
            >
              APPLY NOW
            </Link>

            <p className="text-[15px] font-semibold text-slate-400">
              <span className="text-[20px] font-extrabold text-[#044E83]">562,143 </span>
              <br />
              Accepted Applications
            </p>
          </div>
        </div>
        <div className="pt-[10px] md:pt-[30px]">
          <Image
            src="/images/kmt.png"
            alt="Governor Sindh Kamran Khan Tessori portrait"
            width={700}
            height={800}
            className="h-auto w-full max-w-[520px] md:h-[600px] md:max-w-none"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
