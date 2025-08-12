// components/WorldArticles.jsx
import { Eye, Heart } from "lucide-react";
import { motion } from "framer-motion";

const articles = [
  {
    id: 1,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+1",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
  {
    id: 2,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+2",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
  {
    id: 3,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+3",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
  {
    id: 4,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+4",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
  {
    id: 5,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+5",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
  {
    id: 6,
    title: "Our closest relatives aren't fans of daylight saving time",
    img: "https://via.placeholder.com/400x250.png?text=Article+6",
    date: "Nov 15, 2018",
    views: "15k",
    likes: "278",
  },
];

export default function Articles() {
  return (
    <section className="px-4 py-16 bg-[#f9f9f9]">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6 border-b border-[#d97f1f] inline-block">
        More In Worlds
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {articles.map((article, index) => (
          <motion.div
            key={article.id}
            className="bg-white rounded shadow-md overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <img
              src={article.img}
              alt={article.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <div className="flex items-center text-sm text-gray-600 gap-4 mb-2">
                <span> {article.date}</span>
                <span className="flex items-center gap-1">
                  <Eye size={14} /> {article.views}
                </span>
                <span className="flex items-center gap-1">
                  <Heart size={14} /> {article.likes}
                </span>
              </div>
              <h3 className="font-medium text-base">{article.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
