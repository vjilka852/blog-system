import React from "react";
import BlogCard from "./BlogCard"; // adjust path as needed

const blogData = [
  {
    image: "/assets/lifestyle.jpg",
    category: "Lifestyle",
    title: "A detailed step by step guide to manage your lifestyle",
    description: "A Simple Step-by-Step Guide to Managing Your Lifestyle",
  },
  {
    image: "/assets/startup.jpg",
    category: "Startup",
    title: "How to create an effective startup roadmap or ideas",
    description: "Creating an effective startup roadmap helps you turn an idea into a structure",
  },
  {
    image: "/assets/technology.jpg",
    category: "Technology",
    title: "Learning new technology to boost your career in software",
    description: "Learning New Tech To Boost Your Software Career",
  },
  {
    image: "/assets/tech2.jpg",
    category: "Technology",
    title: "Tips for getting the most out of apps and software",
    description: "Tips for Getting the Most Out of Apps and Software. We use tons of app",
  },
];

const BlogList = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {blogData.map((blog, idx) => (
        <BlogCard key={idx} {...blog} />
      ))}
    </div>
  );
};

export default BlogList;
