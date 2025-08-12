import React from "react";
import img1 from "../../assets/updateds-1.jpg"
import img2 from "../../assets/updateds-2.jpg"
import img3 from "../../assets/updateds-3.jpg"
import img4 from "../../assets/updateds-4.jpg"
import img5 from "../../assets/updateds-5.jpg"


const posts = [
  {
    title: "Elegant Entertaining with Weston Table",
    date: "December 1, 2022",
    image: img1,
  },
  {
    title: "Autumn Entertaining, A Thanksgiving Story",
    date: "December 1, 2022",
    image:  img2,
  },
  {
    title: "My Coffee Table Book Collection",
    date: "December 1, 2022",
    image:  img3,
  },
  {
    title: "Pantry Purge Inspired by The Home Edit",
    date: "December 1, 2022",
    image:  img4,
  },
  {
    title: "My Coffee Table Book Collection",
    date: "December 1, 2022",
    image:  img3,
  },
  {
    title: "School Starter Pack",
    date: "December 1, 2022",
    image:  img5,
  },
  {
    title: "Simple Summer Soirée Entertaining Ideas",
    date: "December 1, 2022",
    image:  img2,
  },
  {
    title: "My Coffee Table Book Collection",
    date: "December 1, 2022",
    image:  img3,
  },
];

const Sidebar = () => (
  <aside className="space-y-8">
    {/* Latest Post */}
    <div>
      <h3 className="uppercase text-sm bg-[#f9f0ea] p-2 font-semibold">Latest Post</h3>
      <ul className="space-y-4 mt-4">
        {posts.map((post, index) => (
          <li key={index} className="flex gap-4 items-center">
            <img src={post.image} alt={post.title} className="w-14 h-14 object-cover rounded-sm" />
            <div>
              <p className="text-sm font-medium text-gray-700 leading-snug">{post.title}</p>
              <span className="text-xs text-gray-500">{post.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>

   
  </aside>
);


const RightSid =()=>(
    <aside className="space-y-8 ">
 {/* Categories */}
    <div>
      <h3 className="uppercase text-sm bg-[#f9f0ea] p-2 font-semibold">Categories</h3>
      <ul className="space-y-2 mt-4 text-sm">
        {['Expression', 'Lifestyle', 'Insight', 'Inspiration', 'Featured'].map((cat, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-700">
            <span className="w-2 h-2 bg-[#e7d6cc] rounded-full"></span> {cat}
          </li>
        ))}
      </ul>
    </div>

    {/* Advertisement */}
    <div className="">
      <h3 className="uppercase text-sm bg-[#f9f0ea] p-2 font-semibold">Advertisement</h3>
      <div className="mt-4 relative  h-93">
        <img src={ img5} alt="Ad" className="w-full object-cover h-93" />
        <div className="absolute inset-0 bg-black/40 text-white p-4 flex flex-col justify-center">
          <p className="text-sm mb-2">Ready to take your business to the next level?</p>
          <p className="text-xs mb-3">Lorem ipsum dolor sit amet consectetur adipiscing elit dolor</p>
          <button className="bg-[#e7b699] text-white px-3 py-1 text-xs uppercase font-semibold self-start">Learn More</button>
        </div>
      </div>
    </div>
    </aside>
)
const FeaturedPost = () => (
  <div className="space-y-6">
    <h2 className="text-3xl font-semibold">Featured Post</h2>
    <div className="relative">
      <img src={ img1} alt="Featured" className="w-full h-96 object-cover rounded-sm" />
      <span className="absolute top-4 right-4 bg-[#f9f0ea] text-[#b5765b] text-xs uppercase px-2 py-1 font-medium">Expression</span>
    </div>
    <div className="bg-[#f9f0ea] p-4 py-8">
      <h3 className="text-xl font-semibold mb-2">My Coffee Table Book Collection</h3>
      <p className="text-sm text-gray-700 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
        Cum sociis natoque penatibus et magnis dis parturient montes, nascetur.
      </p>
      <div className="text-xs text-gray-500 mt-4 flex items-center gap-4">
        <span>December 1, 2022</span>
        <span>No Comments</span>
      </div>
    </div>
  </div>
);

const Updateds = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 py-8 max-w-7xl mx-auto">
      <div className="md:col-span-1">
        <Sidebar />
      </div>
      <div className="md:col-span-2">
        <FeaturedPost />
      </div>
      <div className="md:col-span-1 ">
        <RightSid/>
      </div>
    </div>
  );
};

export default Updateds;
