import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";


import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function App() {
  const slides = [
    {
      id: 1,
      title: "Cozy Coats for Winter Walks",
      img: "https://i.postimg.cc/MHh9MZTw/collection-banner.webp",
    },
    {
      id: 2,
      title: "Warm Beds & Safe Heating",
      img: "https://i.postimg.cc/28TL0HYf/resize.webp",
    },
    {
      id: 3,
      title: "Paw Care & Grooming",
      img: "https://i.postimg.cc/brHTH2zs/pexels-emrahayvali-1981111.jpg",
    },
  ];

  return (
    <div className="mt-8">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        loop={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="w-full h-[400px] md:h-[550px] rounded-2xl overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center">
                <h2 className="text-white text-2xl md:text-4xl font-bold text-center px-6">
                  {slide.title}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
