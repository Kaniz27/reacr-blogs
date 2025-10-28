import React from "react";

const CategoryBlog = ({ blogs, categoryId }) => {
  const filterBlogs = categoryId
    ? blogs.filter((blog) => blog.category_id == categoryId)
    : blogs;
  return (
    <div className="mt-4">
      <div>
        {filterBlogs.map((blog, index) => (
          <div
            key={index}
            className="flex mb-4 items-center gap-3 border border-gray-200 rounded-lg p-3 shadow-sm hover:shadow-md hover:border-pink-400 transition-all duration-300 bg-white"
          >
            <img
              className="w-20 h-20 object-cover rounded-md"
              src={blog.image}
              alt={blog.title}
            />
            <div>
              <p className="font-semibold text-gray-800">{blog.title}</p>
              <div className=" justify-between items-center">
                <p className="text-xs text-gray-500 font-bold mt-1">
                {blog.author}
              </p>
              <button className="text-xs mt-2 font-normal bg-[#fb5875] hover:bg-pink-600 text-white px-1 py-1 rounded-md transition-colors">
                Read Blog
              </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBlog;
