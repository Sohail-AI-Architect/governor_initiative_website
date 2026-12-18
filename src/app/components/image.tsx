"use client";

import React from "react";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const images = [
  { id: 1, image: "/images/1.png", alt: "Governor Sindh Initiative event highlight 1" },
  { id: 2, image: "/images/img11.png", alt: "Governor Sindh Initiative event highlight 2" },
  { id: 3, image: "/images/img10.png", alt: "Governor Sindh Initiative event highlight 3" },
  { id: 4, image: "/images/img9.png", alt: "Governor Sindh Initiative event highlight 4" },
  { id: 5, image: "/images/img7.png", alt: "Governor Sindh Initiative event highlight 5" },
  { id: 6, image: "/images/img8.png", alt: "Governor Sindh Initiative event highlight 6" },
  { id: 7, image: "/images/img4.png", alt: "Governor Sindh Initiative event highlight 7" },
  { id: 8, image: "/images/img5.png", alt: "Governor Sindh Initiative event highlight 8" },
];

/** Homepage image slider (original visual style preserved). */
const Images = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 2,
    slidesToScroll: 2,
    initialSlide: 0,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2, infinite: true, dots: true } },
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1, initialSlide: 0 } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div className="slider-container px-2 md:px-4">
      <Slider {...settings}>
        {images.map((item) => (
          <div key={item.id} className="px-2">
            <div className="w-full">
              <Image
                src={item.image}
                alt={item.alt}
                width={615}
                height={450}
                className="h-[260px] w-full rounded-xl object-cover sm:h-[360px] md:h-[450px]"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Images;
