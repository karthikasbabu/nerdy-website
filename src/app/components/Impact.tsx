"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const blogData = [
  {
    title: "What will happen to the future of coding?",
    image: "/blog1.jpg", // replace with actual path in /public
    date: "Apr 20 2025",
  },
  {
    title: "What will happen to the future of coding?",
    image: "/blog2.jpg",
    date: "Apr 20 2025",
  },
  {
    title: "What will happen to the future of coding?",
    image: "/blog3.jpg",
    date: "Apr 20 2025",
  },
];

export default function Impact() {
  return (
    <section className="bg-white px-6 py-20 md:px-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-12">Our Impact</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {blogData.map((blog, idx) => (
          <div key={idx} className="space-y-4">
            <Image
              src={blog.image}
              alt={blog.title}
              width={400}
              height={240}
              className="rounded-xl object-cover w-full h-[240px]"
            />
            <div className="text-sm text-gray-600 flex justify-between">
              <span>Blog › 5 mins read</span>
              <span>{blog.date}</span>
            </div>
            <h3 className="text-lg font-semibold">{blog.title}</h3>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-center mt-16">
        <button className="px-6 py-3 border border-black rounded-full flex items-center gap-2 hover:bg-black hover:text-white transition-colors">
          View More Blogs
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
