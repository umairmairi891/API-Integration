import React from "react";
import { NavLink } from "react-router-dom";

function Header(){

    return(
<>
<div className="p-5 w-full text-center bg-slate-400">
<h1 className="text-2xl py-5 font-bold">API Integration</h1>

<ul className="flex flex-col md:flex-row gap-5  md:justify-around py-5">
    <li>
       <NavLink className='bg-blue-800 rounded text-white hover:bg-purple-600 font-[Lato] text-xl  px-5 py-3' to='/photos'>
        Photos
       </NavLink>
    </li>
    <li>
        <NavLink className='bg-blue-800 rounded text-white  hover:bg-purple-600 font-[Lato] text-xl px-5 py-3' to='/posts'>
         Posts
        </NavLink>
    </li>
    <li>
        <NavLink className='bg-blue-800 rounded text-white hover:bg-purple-600 font-[Lato] text-xl px-5 py-3' to='/tasks'>
          Tasks
        </NavLink>
    </li>
    <li>
        <NavLink className='bg-blue-800 rounded text-white hover:bg-purple-600 font-[Lato] text-xl px-5 py-3' to='/todolist'>
        ToDoList
        </NavLink>
    </li>
    <li>
        <NavLink className='bg-blue-800 rounded text-white hover:bg-purple-600 font-[Lato] text-xl px-5 py-3' to='/table'>
            Table
        </NavLink>
    </li>
</ul>
</div>
</>
    )
}

export default Header;