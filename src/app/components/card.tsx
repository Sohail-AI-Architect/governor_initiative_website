import React from "react";
import Image from "next/image";

interface PropsType {
  image: string;
  title: string;
}

/** Course card (original visual style preserved). */
const Card: React.FC<PropsType> = ({ image, title }) => {
  return (
    <div className="mb-[50px] rounded-xl border border-gray-300 hover:shadow-lg hover:shadow-slate-200">
      <div className="rounded-xl">
        <Image
          src={image}
          alt={title}
          width={250}
          height={190}
          className="h-[190px] w-[250px] rounded-lg object-cover pb-[10px]"
        />
        <h3 className="w-[250px] content-center px-4 pb-[10px] text-center text-[16px] font-bold text-gray-700">{title}</h3>
      </div>
    </div>
  );
};

export default Card;
