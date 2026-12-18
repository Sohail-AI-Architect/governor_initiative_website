import React from "react";
import Image from "next/image";

/** Program introduction section (original copy/design preserved). */
const Hero1 = () => {
  return (
    <div>
      <h2 className="mt-[40px] px-4 text-center text-[25px] font-bold text-[#044E83]">
        Certified Cloud Applied Generative AI Engineer (GenEng) and Solopreneur <br /> Developing Billion-Dollar Valued Developers and Solopreneurs
      </h2>
      <p className="m-[30px] mr-[20px] items-center justify-between">
        The pace of technological change is accelerating, big players like Microsoft, Amazon, Google, and OpenAI are winning by providing infrastructure, large AI foundation models, frameworks, 3D Metaverse experiences, and massive distribution networks. Solopreneurs trained in this program will win by automating work typically outsourced to employees, by directly connecting to customers by eliminating the middleman, and by developing vertical metaverses, thus paving the way for the first billion-dollar valued solopreneur businesses. This program has the objective to train this new breed of billion-dollar solopreneurs. These solopreneurs will adopt the ultra-lean business model and work independently and will not need to hire employees or other team members.
      </p>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-5 px-4">
        <Image src="/images/img3.png" alt="Students collaborating in the Governor Sindh Initiative program" width={350} height={200} className="img1 h-auto w-full max-w-[350px] rounded-lg p-2 shadow-md shadow-slate-500" />
        <Image src="/images/img2.png" alt="Governor Sindh Initiative learning session" width={380} height={220} className="img1 h-auto w-full max-w-[380px] rounded-lg p-2 shadow-md shadow-slate-500" />
        <Image src="/images/img.png" alt="Program participants at a Governor Sindh Initiative event" width={350} height={200} className="img1 h-auto w-full max-w-[350px] rounded-lg p-2 shadow-md shadow-slate-500" />
      </div>
    </div>
  );
};

export default Hero1;
