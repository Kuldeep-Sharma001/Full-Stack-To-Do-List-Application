import { useState } from 'react'
import '../styles/addTask.css'
import { useNavigate } from 'react-router-dom';
export default ()=>{
    let [taskData, setTaskData]=useState({});
    const navigate = useNavigate();
    const handleAddTask =async ()=>{
        console.log(taskData)
        if(taskData.title && taskData.desc){
        try{
             const api = 'http://localhost:3001/add';
             const response = await fetch(api, {
            method:'Post',
            body:JSON.stringify(taskData),
            credentials:'include',
            headers:{
                'Content-Type':'Application/json'
            }
        })
        console.log('response.ok', response.ok,'response.status : ', response.status);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`)
        }
        setTaskData({});
        const result = await response.json();
        if(result.success){
            console.log(result);
            navigate('/')
        }
        }catch(error){
                console.error('Failed to add task : ', error)
        }}
       
    }
    return(
        <div id="container">
            <h1>Add New Task</h1>
                <label htmlFor="title">Title : </label>
                <input type="text" id="title" name="title" placeholder="Enter Task Title..." value={taskData.title||''}  onChange={(e)=>{setTaskData({...taskData, title: e.target.value})}} autoFocus/>
                <label htmlFor="desc">Description : </label>
                <textarea name="desc" id="desc" placeholder="Enter Task Description..." onChange={(e)=>{setTaskData({...taskData, desc: e.target.value})}} value={taskData.desc||''}>{taskData.desc}</textarea>
                <button className='add-task' onClick={handleAddTask}>Add New Task</button>
        </div>
    )
}