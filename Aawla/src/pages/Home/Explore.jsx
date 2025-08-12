import React from "react";

import img1 from "../../assets/updateds-1.jpg"
import img2 from "../../assets/updateds-2.jpg"
import img3 from "../../assets/updateds-3.jpg"
import img4 from "../../assets/updateds-4.jpg"
import img5 from "../../assets/updateds-5.jpg"


const data = [
  {
    title: "Explore Culinary",
    items: [
      { img: img1, title: "A History of Tokyo in 8 Dishes" },
      { img: img2, title: "Japan’s Whisky Rebellion" },
      { img: img3, title: "Adjika: Sauce of Glory, Pride of Abkhazia" },
      { img: img4, title: "Why Should a Melon Cost As Much As a Car?" },
    ],
  },
  {
    title: "Explore Culture",
    items: [
      { img: img5, title: "One Month off in Indonesia" },
      { img: img3, title: "The Korowai Tribe" },
      { img: img1, title: "Life Among the Trees" },
      { img: img2, title: "Seven Days to Pasola" },
    ],
  },
  {
    title: "Explore Tourism Spot",
    items: [
      { img: img4, title: "How to get to Landmannalaugar – drive, bus or super jeep" },
      { img: img5, title: "Get the most out of Iceland with our 15 travel tips" },
      { img: img2, title: "See the beauty of the Italian Lakes with a Lake Como Boat Hire" },
      { img: img1, title: "Visit Santa Maddalena Church and more in Val di Funes, Italy" },
    ],
  },
];

const Explore = () => {
  return (
    <section className="py-10 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.map((col, i) => (
          <div key={i}>
            <h2 className="text-xl font-bold mb-6 border-b border-gray-200 pb-2">
              {col.title}
            </h2>
            <ul className="space-y-5">
              {col.items.map((item, j) => (
                <li key={j} className="flex gap-4 items-start">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500">Barbara Melton</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Explore;
