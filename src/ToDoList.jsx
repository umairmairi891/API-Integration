import React,{useState} from 'react'

function ToDoList() {
      const [inputTask, setInputTask]=useState('');

  const [task,setTask]=useState([])
  const [editIndex, setEditIndex] = useState(-1);
const [editValue, setEditValue] = useState('');

const addTask=()=>{

  if(inputTask==='') return alert('Please Enter a new Task')

    setTask([...task,inputTask]);
    setInputTask('')
}


const editTask=(value, index)=>{
   setEditIndex(index);
   setEditValue(value);
}

const saveTask=()=>{
  if(editIndex!==-1&& editValue ===''){
    const newTask=[...task] 
    newTask[editIndex]=editValue;
    setTask[newTask]
    setEditIndex(-1);
    setEditValue('')
  }

  
}

const deleteTask = (indexToDelete) => {
  // Use the state setter function to update the task list
  setTask(prevTasks => {
    // 1. Create a copy of the previous tasks array
    const newTasks = [...prevTasks];
    
    // 2. Remove 1 element starting at the indexToDelete
    newTasks.splice(indexToDelete, 1); 
    
    // 3. Return the new array to update the state
    return newTasks;
  });
};


  return (
    <div className='mx-20 py-5 mt-5 bg-blue-100 text-center'>
        
    <input type="text" className='bg-white py-2 px-4 rounded border-2 border-black'   placeholder='Enter task'  value={inputTask}
    onChange={(e)=>setInputTask(e.target.value)}
    />
    <button className='mx-5 bg-purple-600  text-white px-4 py-2 cursor-pointer rounded' onClick={addTask}>Add Task</button>

    <ul className='list-unstyled '>
      {task.map((tasks,index)=>(
        <li className='py-4  bg-slate-100 rounded mx-10 flex justify-around items-center mt-5' key={index}>{tasks}
         <button onClick={()=>editTask(tasks)} className='bg-blue-700  py-1 px-4 rounded text-white cursor-pointer'>Edit</button>
        <button className='bg-red-600 px-4 py-1 rounded text-white cursor-pointer' onClick={()=>deleteTask(index)} >Delete</button>
        
        </li>
      ))}
    </ul>
    </div>
  ) 
}

export default ToDoList