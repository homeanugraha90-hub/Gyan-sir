import React from "react";


import img1 from "../../assets/updateds-1.jpg"
import img2 from "../../assets/updateds-2.jpg"
import img3 from "../../assets/updateds-3.jpg"
import img4 from "../../assets/updateds-4.jpg"
import { Calendar, User } from "lucide-react";



const mainPost = {
  category: "Health",
  author: "Magpie",
  date: "April 7, 2021",
  title: "The secret to moving this sphinx",
  excerpt:
    "The overall global Covid-19 caseload has topped 132.2 million, while the has topped 132.2 million, while the deaths have surged",
  image: img1, // replace with your image
};

const sidePosts = [
  {
    category: "Health",
    title: "Global Covid-19 tops 132.2m",
    excerpt:
      "The overall global Covid-19 caseload has topped 132.2 million, while the deaths have surged",
    image: img2,
  },
  {
    category: "Fitness",
    title: "Global Covid-19 tops 132.2m",
    excerpt:
      "The overall global Covid-19 caseload has topped 132.2 million, while the deaths have surged",
    image: img3,
  },
  {
    category: "Fashion",
    title: "Global Covid-19 tops 132.2m",
    excerpt:
      "The overall global Covid-19 caseload has topped 132.2 million, while the deaths have surged",
    image: img4,
  },
];

const HealthNews= () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h3 className="text-[#965f2e] font-bold uppercase mb-4">Health & Fitness</h3>
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left big article */}
        <div className="md:col-span-2 space-y-4">
          <div className="relative">
            <img
              src={mainPost.image}
              alt={mainPost.title}
              className="w-full h-[300px] md:h-[400px] object-cover rounded"
            />
            <span className="absolute bottom-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
              {mainPost.category}
            </span>
          </div>
          <div className="text-gray-500 text-sm flex items-center gap-4">
            <span><User/> {mainPost.author}</span>
            <span><Calendar/> {mainPost.date}</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">{mainPost.title}</h2>
          <p className="text-gray-700 text-sm">{mainPost.excerpt}</p>
        </div>

        {/* Right side small posts */}
        <div className="space-y-6">
          {sidePosts.map((post, i) => (
            <div key={i} className="flex gap-4 items-start">
              <img
                src={post.image}
                alt={post.title}
                className="w-28 h-24 object-cover rounded-md"
              />
              <div className="flex-1">
                <span className="text-xs uppercase font-bold text-[#965f2e] block">
                  {post.category}
                </span>
                <h4 className="font-semibold text-sm text-gray-900">{post.title}</h4>
                <p className="text-xs text-gray-600 leading-snug">{post.excerpt}</p>
                <div className="text-xs text-gray-400 mt-1 flex gap-4">
                  <span><User/> Magpie</span>
                  <span><Calendar/> April 7, 2021</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthNews;
