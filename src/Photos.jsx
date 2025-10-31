import React, { useEffect, useState } from 'react'

function Photos() {

const [photodata, setPhotoData]=useState([]);

useEffect(()=>{
   fetch('/photos').then((response)=>response.json()).then((data)=>setPhotoData(data))
},[])

  return (
    <div className='card w-full p-5 grid grid-cols-3 gap-5' style={{boxShadow:'0 4px 3px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08)'}}>
     {photodata.map((value, index)=>(
        <div className="p-5 bg-slate-400 rounded">
           <p>{value.id}</p>
           <h2 className='py-2 font-bold'>{value.title}</h2>
           <a>{value.url}</a>
           <h2 href="" className='py-5'>{value.thumbnailUrl}</h2>
        </div>
     ))}
    </div>
  )
}

export default Photos