import React from "react";
import { NavLink } from "react-router-dom";

const BlogDetails = ({post}) => {
  return (
   <div className="w-full mt-10 pb-0">
      <NavLink to={`/blog/${post.id}`}>
        <span
        className="flex text-base font-semibold text-extrabold hover:underline mt-0">
        {post.title}</span>
      </NavLink>

       <p className="flex text-sm space-x-1 ">
        By 
         <span  className="flex text-xs text-gray-600 mt-1 space-x-1 ml-1">
      {post.author} </span>
        on {" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
          <span  className="text-extrabold underline ml-1 flex">{post.category}</span>
        </NavLink>
      </p>
       
      <p className="flex text-[11px] text-gray-500 mt-1 text-center">
      Posted on {post.date}</p>

      <p className=" flex mt-4 text-sm leading-loose text-gray-700 text-left w-full">
        {post.content}</p>

       <div className="flex flex-wrap gap-2 mt-1">
        {post.tags.map((tag, index) => (
          <NavLink key={index} to={`/tags/${tag.replaceAll(" ", "-")}`}>
            <span  className="text-xs text-blue-700 underline">{`#${tag}`}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BlogDetails;
