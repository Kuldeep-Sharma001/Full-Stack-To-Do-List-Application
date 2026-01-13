import { NavLink, useNavigate } from "react-router-dom"
import '../styles/login.css';
import { useState } from "react";
export default () => {
    const navigate = useNavigate();
    const [signupData, setSignupData]=useState({
        "name":'',
        "email":'',
        "password":''
    })
    async function handleSignup(){
        console.log('SignUp credentials : ', signupData);
        try{
             const response = await fetch('http://localhost:3001/signup',{
            method:'post',
            body: JSON.stringify(signupData),
            headers:{
                'Content-Type':'application/json'
            }
        })
        let result = await response.json();
        if(result){
            console.log('You signed up successfully', result);
            document.cookie = 'token=' + result.token;
            navigate('/');
        }
        }catch(error){
            console.error('Something went wrong', error);
        }
       
    }
    return(
        <>
            <div className="login-container" id="conatainer">
                <h1>SignUp</h1>
                <label htmlFor="name">Name:</label>
                <input type="text" className="name" id="name" name="username" autoFocus placeholder="Enter Your Name..." onChange={(e)=>{setSignupData({...signupData, name:e.target.value})}} />
                <label htmlFor="email">Email : </label>
                <input type="email" name="email" className="email" placeholder="Enter your email..." id="email" onChange={(e)=>{setSignupData({...signupData, email:e.target.value})}}/>
                <label htmlFor="password" name='password'>Password:</label>
                <input type="text" id="password" className="password" placeholder="Password..." onChange={(e)=>{setSignupData({...signupData, password:e.target.value})}}/>
                <button className="login-btn" onClick={handleSignup}>SignUp</button>
                <NavLink to='/login'>login?</NavLink>
            </div>
        </>
    )
}