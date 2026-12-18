import React from "react";
import Card from "./card";

/** Advanced courses section (original content/order preserved). */
const Hero3 = () => {
  const cardData = [
    { id: 1, img: "/images/4.jpg", title: "Artificial Intelligence" },
    { id: 2, img: "/images/5.jpg", title: "Web 3 and Metaverse" },
    { id: 3, img: "/images/6.jpg", title: "Cloud-Native Computing" },
    { id: 4, img: "/images/7.jpg", title: "Ambient Computing and Io T" },
    { id: 5, img: "/images/8.jpg", title: "Genomics and Bioinformatics" },
    { id: 6, img: "/images/9.jpg", title: "Network Programmability and Automation" },
  ];

  return (
    <div>
      <h2 className="px-6 py-8 text-left text-3xl font-extrabold text-[#044E83] md:px-12">Advanced Courses</h2>
      <div className="flex flex-wrap gap-6 px-6 py-6 md:px-12">
        {cardData.map((item) => (
          <Card key={item.id} image={item.img} title={item.title} />
        ))}
      </div>
    </div>
  );
};

export default Hero3;
