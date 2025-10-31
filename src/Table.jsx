import React,{useState, useEffect} from 'react'

function Table() {
    
const [userdata, setUserData]=useState([]);

const getUsers=()=>{
  fetch('/users').
  then(res=>res.json())
  .then(data=>setUserData(data)
  ).catch((err)=>console.log(err))
}

useEffect(()=>{
  getUsers();
},[])
  return (
    <div className='w-full text-center'>
        <h1 className='py-4 font-bold text-2xl font-[Itel] bg-slate-600 text-white'>User Table </h1>

        <table className='responsive w-full '>
    <thead style={{width:"100%"}}>
      <tr className='text-lg bg-black text-white p-4' >
    <th>Id</th>
     <th >Name</th>
     <th >UserName</th>
     <th >Email</th>
     <th>Address</th>
     <th>Phone</th>
     <th>Website</th>
      </tr>
    </thead>
    
    <tbody className='w-full p-5'>
    {userdata.map((data,index)=>(
      <tr className='text-center  border-2 border-black'>
        <td className=''>{data.id}</td>
        <td className=' text-start px-4'>{data.name}</td>
        <td className='text-start'>{data.username}</td>
        <td className='text-start'>{data.email}</td>
         <td className="text-start" >{data.address.city}</td>
         <td className='text-start'>{data.phone}</td>
         <td className='text-start'>{data.website}</td>
      </tr>
    ))}
    </tbody>
   </table>
    </div>

  )
}

export default Table