// import { div } from "framer-motion/client";
import React from "react";
import Faq from "./Faq";
import Articles from "./Acticles";

const About = () => {
  return (
    <div>


    <div className="max-w-7xl mx-auto px-4 py-10 bg-white text-gray-800">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-4xl font-bold">About Us</h1>
        <div className="border-t-4 border-gray-200 w-16 mt-2"></div>
        <div className="text-sm text-right mt-2 text-gray-500">
          <a href="#" className="text-[#cc8a51] hover:underline">
            Home
          </a>{" "}
          
         
          &gt; <span>About</span>
        </div>
      </div>

      {/* Image + Text Section */}
      <div className="flex flex-col lg:flex-row gap-10 mt-10">
        {/* Image */}
        <div className="lg:w-1/2 w-full">
          <img
            src="https://images.unsplash.com/photo-1485217988980-11786ced9454"
            alt="Flying Girl"
            className="w-full h-auto object-cover rounded"
          />
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2 w-full flex flex-col justify-center">
          <h2 className="text-4xl font-light">
            Top Stories from{" "}
            <span className="text-[#cb6e16] font-bold">Around the World</span>
          </h2>
          <p className="mt-4 font-medium">
            Politicians have looked weak in the face of such natural disaster,
            with many facing criticism from local.
          </p>
          <p className="mt-4 text-gray-700">
            Politicians have looked weak in the face of such natural disaster,
            with many facing criticism from local residents for doing little
            more than turning up as “flood tourists” at the site of disasters,
            incapable of helping those in crisis and only there for a photo.
          </p>
        </div>
      </div>

      {/* 3 Feature Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {/* Box 1 */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gray-100 p-4 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 17v-2H3V5a2 2 0 012-2h14a2 2 0 012 2v10h-6v2m-4 0v2m0-2H9m6 0h-2"
                />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg">Engaging Opportunities</h3>
          <p className="text-gray-600 text-sm mt-2">
            Maecenas mauris elementum, est morbi interdum cursus at elite
            imperdiet libero. Proin odios nulla.
          </p>
        </div>

        {/* Box 2 */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gray-100 p-4 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 9h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg">Source of Daily News</h3>
          <p className="text-gray-600 text-sm mt-2">
            Maecenas mauris elementum, est morbi interdum cursus at elite
            imperdiet libero. Proin odios nulla.
          </p>
        </div>

        {/* Box 3 */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gray-100 p-4 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3v18h18M9 17H7V9h2m4 8h-2V5h2m4 12h-2v-6h2"
                />
              </svg>
            </div>
          </div>
          <h3 className="font-semibold text-lg">Rankings and Ratings</h3>
          <p className="text-gray-600 text-sm mt-2">
            Maecenas mauris elementum, est morbi interdum cursus at elite
            imperdiet libero. Proin odios nulla.
          </p>
        </div>
      </div>
    </div>




    <Faq />
    <Articles/>
        </div>
  );
};

export default About;
