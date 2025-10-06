
import React from 'react';
import { Link } from 'react-router-dom';

const Banner = ({ data }) => {
  return (
    <div className="my-8">
      <Link to={data.link || '#'}>
        <div className="relative w-full h-64 bg-cover bg-center rounded-lg overflow-hidden" style={{ backgroundImage: `url(${data.images[0]})` }}>
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold">{data.heading}</h2>
            <p className="text-md md:text-xl mt-2">{data.subheading}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Banner;
