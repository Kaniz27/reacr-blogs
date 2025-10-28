import React from "react";

const BlogCard = ({ blog }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-pink-400 transition-all duration-300 bg-white overflow-hidden">
      {/* Left Side - Image */}
      <div className="sm:w-1/3 w-full">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-56 sm:h-full object-cover rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none"
        />
      </div>

      {/* Right Side - Content */}
      <div className="p-5 sm:w-2/3">
        <h2 className="text-xl font-semibold text-gray-800 hover:text-pink-600 transition-colors">
          {blog.title}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          By <span className="font-medium text-gray-700">{blog.author}</span> •{" "}
          {blog.date} • {blog.read_time}
        </p>

        <p className="text-gray-600 mt-3">{blog.short_description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {blog.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm text-gray-500">{blog.views} views</span>
          <div>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <button
              className="btn  text-white bg-[#fb5875] py-1 px-3 rounded-md font-normal"
              onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}
            >
              Read Blog
            </button>
            <dialog id={`modal_${blog.id}`} className="modal">
              <div className="modal-box max-w-6xl  ">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                    ✕
                  </button>
                </form>
                {/* modal ar kaj */}
                <div>
                  <div className="flex flex-col sm:flex-row items-center gap-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-pink-400 transition-all duration-300 bg-white overflow-hidden">
                    {/* Left Side - Image */}
                    <div className="sm:w-1/3 w-full">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-56 sm:h-full object-cover rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none"
                      />
                    </div>

                    {/* Right Side - Content */}
                    <div className="p-5 sm:w-2/3">
                      <h2 className="text-xl font-semibold text-gray-800 hover:text-pink-600 transition-colors">
                        {blog.title}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        By{" "}
                        <span className="font-medium text-gray-700">
                          {blog.author}
                        </span>{" "}
                        • {blog.date} • {blog.read_time}
                      </p>

                      <p className="text-gray-600 mt-3">
                        {blog.long_description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {blog.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer Info */}
                      <div className="mt-4 flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          {blog.views} views
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
