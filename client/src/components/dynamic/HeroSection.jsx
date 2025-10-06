
import React, { useState, useEffect } from 'react';

const HeroSection = ({ data }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % data.images.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearTimeout(timer);
  }, [currentSlide, data.images.length]);

  return (
    <div className="relative w-full h-[60vh] overflow-hidden">
      {data.images.map((image, index) => (
        <div
          key={index}
          className={`absolute w-full h-full transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={image} alt={data.heading} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white text-center">
            <h1 className="text-4xl md:text-6xl font-bold">{data.heading}</h1>
            <p className="text-lg md:text-2xl mt-4">{data.subheading}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroSection;
