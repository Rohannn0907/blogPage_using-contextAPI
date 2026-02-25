import React from 'react'
import Header from '../components/Header'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';

const TagPage = () => {
    const navigation = useNavigate();
    const location = useLocation();
    const tag = location.pathname.split('/').at(-1);

    return (
         <>
    <Header />
        <div className="max-w-[620px] mx-auto px-4 pt-16 pb-10 flex flex-col gap-y-1">
           
             <div className="flex items-center gap-x-3">
                <div className='flex font-bold '>
                    <button  className="border border-gray-400 px-3 py-1 text-md font-bold w-fit" 
                    onClick={() => navigation(-1)}>
                        Back
                        </button>
                </div>
                
                <h2 className="text-lg font-extrabold">
                    Blogs Tagged &nbsp;
                    <span  className="text-blue-700 underline font-extrabold"> # {tag}</span>
                </h2>

            </div>
            <Blogs />
            <Pagination />
        </div>
        </>
    )
}

export default TagPage