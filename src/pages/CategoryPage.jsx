import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';
import Header from '../components/Header';

const CategoryPage = () => {
    const location = useLocation();
    const navigation = useNavigate();
    const category = location.pathname.split('/').at(-1);

    return (
        <>
         <Header />
         <div className="max-w-[620px] mx-auto px-4 pt-16 pb-10 flex flex-col gap-y-1">
           
           <div className="flex items-center gap-x-3">
                <div  className="border border-gray-400 px-3 py-1 text-md w-fit font-bold">
                    <button onClick={() => navigation(-1)}>Back</button>
                </div>
                <h2 className="text-lg font-extrabold">
                    Blogs  On <span  className="underline font-extrabold">{category}</span>
                </h2>
            </div>
            
            <Blogs />
            <Pagination />
        </div>
        </>
    )
}

export default CategoryPage