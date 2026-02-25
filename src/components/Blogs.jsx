import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'  
import Spinner from './Spinner'
import BlogDetails from './BlogDetails'

const Blogs = () => {
    // Consume
    const { posts, loading } = useContext(AppContext);
    console.log(posts);
    return (
      <div className="max-w-[620px] mx-auto px-4 pt-4 pb-10 flex flex-col gap-y-8">
            {loading ? (
                <Spinner />
            ) : posts.length === 0 ? (
                <div>
                    <p className="text-gray-500 text-center mt-10">
                      No Post Found</p>
                </div>
            ) : (
                // posts.map((post) => {
                //     return <div key={post.id} className="">
                //         <p className="font-bold text-sm ">
                //           {post.title}</p>
                //         <p className="text-[14px]">
                //             By <span className="italic">{post.author}
                //               </span> or{" "}
                //             <span className="underline font-bold">
                //               {post.category}</span>
                //         </p>
                //         <p className="text-[14px]">Posted on {post.date}</p>
                //         <p className="text-[16px] mt-[13px]">{post.content}</p>
                //         <div className="flex flex-wrap gap-x-2 items-center">
                //             {post.tags.map((tag, index) => {
                //                 return <span key={index}
                //                  className="text-xs font-semibold underline text-blue-700 cursor-pointer">
                //                   #{tag}</span>;
                posts.map((post) => (
                    <BlogDetails key={post.id} post={post} />
                ))
            )}
        </div>
    );
};

export default Blogs;

