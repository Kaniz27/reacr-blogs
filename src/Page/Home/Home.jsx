import React, { useEffect, useState } from "react";
import Blogs from "./HomeComponents/Blogs";
import Category from "./HomeComponents/Category";
import CategoryBlog from "./HomeComponents/CategoryBlog";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const[categoryId,setCategoryId]=useState()
  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  useEffect(() => {
    fetch("category.json")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);
  const handleCategoryId=(id)=>{
    setCategoryId(id);
    
  }
  return (
    <div className=" container mx-auto px-24 mt-12">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8 border">
          <Blogs></Blogs>
        </div>
        <div className="col-span-4 border border-gray-200 px-4 py-4 rounded-md">
          <Category categories={categories}  handleCategoryId={ handleCategoryId}></Category>
          <CategoryBlog categoryId={categoryId} blogs={blogs}></CategoryBlog>
        </div>
      </div>
    </div>
  );
};

export default Home;
