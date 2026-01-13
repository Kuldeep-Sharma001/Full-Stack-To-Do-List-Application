import {useState  } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import '../styles/login.css';
export default()=>{
    const [loginData, setLoginData]= useState({
        "email":'',
        "password":''
    })
    const [msg, setMsg]=useState('')
    const [token, setToken]=useState('')
    const navigate = useNavigate('')
  async  function handleLogin(){
        console.log('Handle Login function called : ', loginData)
        const response = await fetch('http://localhost:3001/login',{
            method:'post',
            body:JSON.stringify(loginData),
            headers:{
                'Content-Type':'application/json',
            },
             credentials: 'include' 
        })
        
        const result = await response.json();
        if(result.success){
            console.log('',result);
            // document.cookie= 'token='+result.token;
            setLoginData({"email":'', "password":''})
            localStorage.setItem('login',true)
            navigate('/')           
        }else{
            setMsg(result.message);
            console.log(result.message);
        }
        
    }
    // console.log(document.cookie)
    return(
        <>
            <div className="login-container" id="conatainer">
                <h1>Login</h1>
                {msg?<h3 className="res-msg">{msg}</h3>:''}
                <label htmlFor="email">Email : </label>
                <input type="email" className="email" value={loginData.email} placeholder="Enter your email..." id="email" autoFocus onChange={(e)=>{setLoginData({...loginData, email:e.target.value})}}/>
                <label htmlFor="password">Password:</label>
                <input type="text" id="password" className="password" value={loginData.password} placeholder="Password..." onChange={(e)=>{setLoginData({...loginData, password:e.target.value})}}/>
                <button className="login-btn" onClick={handleLogin}>Login</button>
                <NavLink to='/signup'>SignUp?</NavLink>
            </div>
        </>
    )
}