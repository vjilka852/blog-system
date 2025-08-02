import React from "react";

const BlogCard = ({ image, category, title, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden w-full max-w-sm">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <span className="inline-block px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 rounded-full mb-3">
          {category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {title}
        </h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default BlogCard;
