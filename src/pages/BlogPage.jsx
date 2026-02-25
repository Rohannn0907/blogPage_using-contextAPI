import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Header from "../components/Header";
import BlogDetails from "../components/BlogDetails";

const BlogPage = () => {
  const [blog, setBlog] = useState(null);
  const [relatedblog, setRelatedblog] = useState([]);
  const location = useLocation();
  const navigation = useNavigate();
  const { loading, setLoading } = useContext(AppContext);
  const blogId = location.pathname.split("/").at(-1);
  const newBaseUrl = "https://codehelp-apis.vercel.app/api/";

  useEffect(() => {
    if (blogId) {
      const fetchRelatedBlogs = async () => {
        setLoading(true);
        let url = `${newBaseUrl}get-blog?blogId=${blogId}`;
        try {
          const res = await fetch(url);
          const data = await res.json();
          setBlog(data.blog);
          setRelatedblog(data.relatedBlogs);
        } catch (err) {
          console.log(err);
          setBlog(null);
          setRelatedblog([]);
        }
        setLoading(false);
      };
      fetchRelatedBlogs();
    }
  }, [blogId, newBaseUrl, setLoading]);

  return (
    <>
     <Header />
      <div className="max-w-[620px] mx-auto px-4 pt-16 pb-10 flex flex-col gap-y-3">
     
      <div className="border border-gray-400 px-3 py-1 text-md w-fit font-bold">
        <button onClick={() => navigation(-1)}>
          Back
          </button>
      </div>
      
      <div className="flex flex-col gap-y-3 items-start justify-start">
        {loading ? (
          <p>Loading...</p>
        ) : blog ? (
          <div className="flex flex-col gap-y-3 items-start justify-start">
            <BlogDetails post={blog} />
            <h2 className="font-extrabold text-4xl mt-6">Related Blogs</h2>
            {relatedblog.map((post) => (
              <div key={post.id}>
                <BlogDetails post={post} />
              </div>
            ))}
          </div>
        ) : (
          <p>No Blog Found</p>
        )}
      </div>
    </div>
    </>
  );
};

export default BlogPage;
