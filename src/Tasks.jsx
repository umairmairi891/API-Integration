import React, { useState,useEffect } from 'react'

function Tasks() {

    const [taskData, setTaskData]=useState([])

 async function fetchData(){
  const response= await fetch('/tasks').then((res)=>res.json());

  console.log('hi');
  
  setTaskData(response)  
}

useEffect(()=>{
  fetchData()
})


  return (
    <>
    <div className='w-full text-center py-4 font-bold text-2xl font-[Lato]'>Tasks</div>
    <div className="w-full p-5 bg-gray-500">
        {taskData.map((value,index)=>(
            <div className="p-5 bg-slate-300 my-3 " style={{boxShadow:'0 4px 6px rgba(0,0,0,0.1),0 1px 3px rgba(0,0,0,0.08)'}}>
              <ul className='flex justify-between'>
                <li>{value.id}</li>
                <li className='uppercase'>{value.title}</li>
                <li>Is Completed <input type="checkbox" className='ml-4 p-3'  checked={value.completed}   />{value.completed}</li>
              </ul>
            </div>
        ))}
    </div>
    </>
     
    

  )
}

export default Tasks