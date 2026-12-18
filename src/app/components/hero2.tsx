import React from "react";
import Card from "./card";

/** Core courses section (original content/order preserved). */
const Hero2 = () => {
  const cardData = [
    { id: 1, img: "/images/1.jpg", title: "Programming Fundamentals" },
    { id: 2, img: "/images/2.jpg", title: "Web2 Using NextJS" },
    { id: 3, img: "/images/3.jpg", title: "Earn as, you learn" },
  ];

  return (
    <div>
      <h2 className="px-6 py-8 text-left text-3xl font-extrabold text-[#044E83] md:px-12">Core Courses Sequence</h2>
      <div className="flex flex-wrap gap-6 px-6 py-6 md:px-12">
        {cardData.map((item) => (
          <Card key={item.id} image={item.img} title={item.title} />
        ))}
      </div>
    </div>
  );
};

export default Hero2;
