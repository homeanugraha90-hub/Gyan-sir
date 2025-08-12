import React, { useState, useEffect } from "react";

const dummyBlogs = Array.from({ length: 25 }).map((_, index) => ({
  title: `All Natural Italian-Style Chicken Meatballs ${index + 1}`,
  description:
    "Qui nunc nobis videtur parum clari, sollemnes in futurum putamus parum claram legere.",
  author: "Jessica Doon",
  time: `${(index % 12) + 1} hours ago`,
  image: `https://picsum.photos/400/250?random=${index + 1}`, // Random image
}));

const BlogCard = ({ post }) => (
  <div className="bg-white rounded-lg shadow hover:shadow-lg transition-all duration-300">
    <img
      src={post.image}
      alt={post.title}
      className="w-full h-52 object-cover rounded-t-lg"
    />
    <div className="p-5">
      <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
      <div className="text-sm text-gray-500 mb-2 flex items-center gap-4">
        <span> {post.author}</span>
        <span> {post.time}</span>
      </div>
      <p className="text-gray-600 text-sm">{post.description}</p>
    </div>
  </div>
);

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const blogsPerPage = 9;

  const totalPages = Math.ceil(dummyBlogs.length / blogsPerPage);

  useEffect(() => {
    // Dummy fetch logic (replace with API later)
    const start = (page - 1) * blogsPerPage;
    const end = start + blogsPerPage;
    setBlogs(dummyBlogs.slice(start, end));

    // If using real backend, use this:
    /*
    fetchBlogsFromAPI(page);
    */
  }, [page]);

  // Uncomment & use when ready with backend
  /*
  const fetchBlogsFromAPI = async (pageNumber = 1) => {
    try {
      const response = await axios.get(`https://your-api.com/api/blogs?page=${pageNumber}&limit=9`);
      setBlogs(response.data.blogs);
      setTotalPages(response.data.totalPages);
      setPage(pageNumber);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };
  */

  return (
    <section className="bg-white">
      {/* Banner */}
      <div
        className="relative h-[480px] bg-cover bg-center bg-no-repeat flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('https://picsum.photos/400/250?rand')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold">Blog List</h1>
          <p className="mt-2">
            <span className="text-[#a75c22]">Home</span> &gt; About
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs found.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post, idx) => (
              <BlogCard key={idx} post={post} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`w-9 h-9 border border-gray-300 rounded ${
                  num === page
                    ? "bg-[#a75c22] text-white"
                    : "text-gray-600 hover:bg-[#a75c22] hover:text-white"
                }`}
              >
                {num}
              </button>
            ))}
            {page < totalPages && (
              <button
                onClick={() => setPage(page + 1)}
                className="w-9 h-9 bg-[#a75c22] text-white rounded hover:bg-[#98602c]"
              >
                →
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
