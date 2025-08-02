import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-purple-200 via-white to-purple-200 h-[600px] flex items-center justify-center">
      <div className="text-center max-w-2xl px-4 text-gray-900">
        {/* Optional announcement or subheading */}
        {/* <div className="mb-4 inline-block rounded-full bg-white/60 px-4 py-2 shadow-sm ring-1 ring-gray-300 text-sm text-gray-800">
          Announcing our next round of funding. <span className="text-indigo-600 font-medium">Read more →</span>
        </div> */}

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcom To My Blog <br /> Website
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <Link to="/dashboard/write-blog">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-lg">
              Get Started
            </button>
          </Link>
          {/* Uncomment if needed
          <Link to="/about">
            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md text-lg hover:bg-gray-100 transition">
              Learn More
            </button>
          </Link> 
          */}
        </div>
      </div>
    </div>
  );
};

export default Hero;
