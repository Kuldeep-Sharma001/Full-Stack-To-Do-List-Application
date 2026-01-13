import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import '../styles/addTask.css';

export default () => {
    const {id}=useParams();
    let [taskData, setTaskData]=useState({title:'', desc:''})
    const navigate = useNavigate('')
    // console.log(id);
    async function fetchData() {
  try {
    const response = await fetch('http://localhost:3001/task/' + id);
    const data = await response.json();
    console.log(data);
    if (data && typeof data === 'object' && 'title' in data && 'desc' in data) {
      setTaskData(data);
    } else {
      console.error('Invalid task data:', data);
      setTaskData({ title: '', desc: '' }); // fallback to default
    }
  } catch (error) {
    console.error('Failed to fetch task:', error);
    setTaskData({ title: '', desc: '' }); // fallback on error
  }
}
    useEffect(()=>{
        fetchData();
    },[])
    async function handleUpdate(){
        console.log(taskData);
        let api = 'http://localhost:3001/update/'+id
        // console.log(api);
        let response = await fetch(api,{
            method:'put',
            body:JSON.stringify(taskData),
            headers:{
                'Content-Type':'application/json'
            }
        })
        setTaskData({})
        navigate('/')        
    }
  return (
    <div id="container">
      <h1>Update Task</h1>
      <label htmlFor="title">Title : </label>
      <input
        type="text"
        id="title"
        name="title"
        placeholder="Enter Task Title..."
        autoFocus
        value={taskData.title||''}
        onChange={(e)=>{setTaskData({...taskData,title: e.target.value})}}
      />
      <label htmlFor="desc">Description : </label>
      <textarea
        name="desc"
        id="desc"
        placeholder="Enter Task Description..."
        value={taskData.desc||''}
        onChange={(e)=>{setTaskData({...taskData,desc: e.target.value})}}
      ></textarea>
      <button className='update-task' onClick={handleUpdate} >Update Task</button>
    </div>
  );
};