import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { useState } from 'react';
const Login = () => {
  let navigate = useNavigate();
   const [credentials, setCredentials] = useState({
    password: "", email: "",});
  
    const handleSubmit = async(e) =>{
     e.preventDefault();
     const response = await fetch("https://deliverygofood-1.onrender.com/api/loginuser",{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: credentials.email, password: credentials.password, })
     });
     const json = await response.json();
     console.log(json);
     if(!json.success){
      alert("Enter valid credentials");
     }
     if(json.success){
      localStorage.setItem('token', json.authToken);
      localStorage.setItem("userEmail",credentials.email)
  
      // redirect to home page
      navigate("/");
     }
    }
    const onChange = (e) => {
      setCredentials({...credentials, [e.target.name]: e.target.value});
  
    }
  return (
    <>
      <div className="container">
           <form onSubmit= {handleSubmit}> 
     <div className="mb-3">
       <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
       <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name = "email" value={credentials.email} onChange={onChange}/>
       <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
     </div>
     <div className="mb-3">
       <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
       <input type="password" className="form-control" id="exampleInputPassword1" name ="password" value={credentials.password} onChange={onChange}/>
     </div>
    
    
     <button type="submit" className="btn btn-success">Submit</button>
     <Link to = "/signup" className  = "m-3 btn btn-danger" >Create an new account</Link>
   </form>
   </div>
     
      </>
  )
}

export default Login