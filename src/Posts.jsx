import React, { useEffect, useState } from 'react'

function Posts() {

    const [postdata, setPostData]=useState([])

useEffect(()=>{
    fetch('/posts').then((response)=>response.json()).
    then((data)=>setPostData(data))
    
},[]);

  return (
    <div>
      <div className="card p-6 w-full h-[20%] grid grid-cols-3 gap-5  justify-center ">
        {postdata.map((value,index)=>(
            
            <div className="p-5 w-[80%] bg-slate-400  text-center text-lg rounded" style={{boxShadow:'0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08)'}}>
             <p key={index} className='text-start'>{value.id}</p>
             <h2 className='font-bold font-[
             Itel] uppercase text-start'>{value.title}</h2>
             <p className="font-[Lato] py-2 text-start">{value.body}</p>
        </div>
        ))}
      </div>
    </div>
  )
}

export default Posts;