import React from "react";
import img1 from "../../assets/updateds-1.jpg";
import img2 from "../../assets/updateds-2.jpg";
import img3 from "../../assets/updateds-3.jpg";
import img4 from "../../assets/updateds-4.jpg";
import img5 from "../../assets/updateds-5.jpg";
import blogMain from "../../assets/updateds-4.jpg";

const allImg = [
    {

        img: img1,
    },
    {

        img: img2,
    },
    {

        img: img3,
    },
    {

        img: img4,
    },
    {

        img: img5
    },
]

const Blogs = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 px-4 max-w-7xl mx-auto">
        {/* Main Post */}
        <div className="lg:col-span-9 space-y-6">
            <div className="bg-white shadow-sm">
                <img src={blogMain} alt="Main Blog" className="w-full h-96 object-cover" />
                <div className="p-4">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>By <strong className="text-black">Amr SadeQ</strong></span>
                        <span>August 24, 2015</span>
                        <span>• 8 min read</span>
                        <span className="text-blue-500">Leave a comment</span>
                        <span className="text-blue-600">In Holidays</span>
                        <span>• 3630 views</span>
                    </div>
                    <h2 className="text-2xl font-bold mt-3 mb-2">
                        Luxury yurt pod accommodation in Lanzarote, with eco car
                    </h2>
                    <p className="text-sm text-gray-700 mb-2">
                        This twin luxury eco yurt sleeps up to 6 guests.
                        <span className="text-orange-600 font-semibold"> Islands It is 2 yurts</span> next to each other creating a great space for
                        people with children or 4 adults. This twin yurt has its own terrace and comes with its own shower room and
                        outdoor kitchen. This Yurt is from Mongolia where they live in this form of ‘house’ throughout the year,
                        it is fitted with marble flooring, luxury fabrics and furnishing.
                    </p>
                    <p className="text-sm text-gray-700">
                        The yurts shower room has been styled with a walk in shower and free standing marble sink. It’s outdoor fully
                        fitted kitchen has a breakfast bar with granite work top and overlooks the yurts terrace area with the garden teak
                        dining set. The south facing terrace is perfect for relaxing and catching some sunshine, you are also able to have a
                        BBQ and enjoy some al fresco dining.
                    </p>
                    <div className="flex justify-center">

                        <button className="bg-[#a07147] text-white px-4 py-2 mt-4 text-sm">READ MORE</button>
                    </div>
                </div>
            </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase text-gray-700 border-b pb-2 mb-4">Most Popular</h3>
            <div className="space-y-6">
                {allImg.map((img, idx) => (
                    <div key={idx} className="flex gap-3">
                        <img src={img.img} alt="popular" className="w-20 h-20 object-cover rounded" />
                        <div>
                            <span className="text-[10px] text-white bg-[#a07147] px-2 py-[2px] rounded uppercase">Holidays</span>
                            <p className="text-sm mt-1 font-medium text-gray-800">
                                {idx % 2 === 0 ? "Lanzarote luxury farmhouse accommodation, Canary Islands" : "Yurt holiday accommodation in Lanzarote, Canary Islands"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default Blogs;