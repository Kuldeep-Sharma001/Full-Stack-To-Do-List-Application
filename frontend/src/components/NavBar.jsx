import {NavLink, useNavigate } from "react-router-dom"
import '../styles/navbar.css';
export default function NavBar(){
    const navigate = useNavigate();
    async function logout(){
        // console.log('logout')
        localStorage.clear('login')
        const response = await fetch('http://localhost:3001/logout',{
            method:'get',
            credentials:'include'
        })
        const result =await response.json();
        console.log(result); 
        if(result.success){
            navigate('/login')
        }      
    }
    return(
        <>
        <nav id="nav">
            <div className="logo" >ToDo App</div>
            <ul className="nav-links">
                {
                    (localStorage.getItem('login'))?(<><li><NavLink to="/" className="home">List</NavLink></li>
                <li><NavLink to="/add" className="add">Add Task</NavLink></li>               
                <li className="logout" onClick={logout}>Log Out</li></>):(<li><NavLink to="/login" className="login">Log In</NavLink></li>)
                }
                
            </ul>
        </nav>
        </>
    )
}