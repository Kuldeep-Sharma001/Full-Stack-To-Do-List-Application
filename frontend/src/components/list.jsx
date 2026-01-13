import { Fragment, useEffect, useState } from "react";
import '../styles/list.css';
import { Link, useNavigate } from "react-router-dom";
export default ()=>{
    let navigate=useNavigate();
    const [taskData, setTaskData]=useState([]);
    const [allSelect, setAllSelect]=useState([]);
    useEffect(()=>{
        fetchData();
        },[])
        async  function fetchData(){
        const response = await fetch('http://localhost:3001',{
            credentials:'include'
        });
        const result = await response.json();
        if(result.success){
               setTaskData(result.data)
                // console.log(result.data);
        }  
        // console.log(taskData);  
        }
    async function deleteTask(id){
        let res = await fetch(`http://localhost:3001/delete/${id}`, {
            method:'delete'})
            res = await res.json();
            console.log(res);
            if(res.success){
                console.log('Item deleted');
                fetchData();
            }
    }   
     function selectAll(e){
        // console.log(e.target.checked);
        if(e.target.checked){
           let allIds= taskData.map(task=>task._id);
        //    console.log(allIds)
        setAllSelect(allIds)
        }
        else{
            setAllSelect([])
        }
    }
    
    function selectOneFunc(id){
        // console.log(id);
        
        if(allSelect.includes(id)){
            // console.log('Yes includes')
           let ids=allSelect.filter(select=>select!=id);
            // console.log(ids);
            setAllSelect(ids);
        }
        else{
            // console.log('not include')
            setAllSelect([id, ...allSelect])
        }
    }
    async function deleteSelected(){
        // console.log(allSelect);
        try{
            let response = await fetch('http://localhost:3001/delete-multiple',{
            method:'delete',
            body:JSON.stringify(allSelect),
            headers:{
                "Content-Type":"application/json"
                }           
        })
        if(response.ok){
            console.log('Items deleted');
            navigate('/')
            
        }
        }catch(error){
            console.error('Something went wrong : ',error)
        }
    }
    // console.log(allSelect);
    return(
        <div className="container">
            <h1>To Do List</h1>
            {
                taskData?.length>0 ? <ul>
                
                <li className="list-header"><input type="checkbox" name="select-all" id="select-all" onChange={selectAll}/> </li>
                 <li className="list-header">S. No. </li>
                 <li className="list-header">Title </li>
                 <li className="list-header">Description</li>   
                 <li className="list-header">Action</li> 
                 {taskData.map((task, index)=><Fragment key={task._id}>    
                    <li className="list-item"><input type="checkbox" name="select-item" id="" checked={allSelect.includes(task._id)} onChange={()=>{selectOneFunc(task._id)}}/></li>
                    <li className="list-item">{index+1}</li>
                    <li className="list-item">{task.title}</li>
                    <li className="list-item">{task.desc}</li>
                    <li className="list-item "><button className="delete" onClick={()=>{deleteTask(task._id)}}>Delete</button><Link to={'/update/'+task._id} className="update-link list-item">Update</Link></li>
                 </Fragment>)}
                </ul>:<h1>No Data available</h1>
                
            }
             {
                taskData.length>0?<button className="delete deleteAll" onClick={()=>deleteSelected()}>Delete Selected</button>:''
             }
            
        </div>
    )
}