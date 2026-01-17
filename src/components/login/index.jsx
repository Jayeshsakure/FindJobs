/* eslint-disable react-hooks/exhaustive-deps */
import './index.css';
import { useEffect, useState } from "react";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';





const Login = () => {


  const navigate = useNavigate();
  const token =Cookies.get("myToken");

  useEffect(()=>{
   if(token !== undefined){
    navigate("/");
   }
     
  },[]); 

  const [allValues,setValues] = useState({
    
    username : "",
    password : "",
    errorMesg : ""
  });


  const onSubmitUser =async(e)=>{
    
    e.preventDefault();
   
    const api = "https://apis.ccbp.in/login";

    let tempUserName;
    let tempPassWord;

    if(allValues.username ==="Jayesh" && allValues.password === "jayesh@2025" ){
      tempUserName ="rahul";
      tempPassWord ="rahul@2021";
    }

    const userDetails = {username: tempUserName,
                        password: tempPassWord}
   
    const options = {
           
      method : "post",
      body : JSON.stringify(userDetails)
    }

    try {

      const response =await fetch(api,options);

      const data = await response.json();

      if (response.ok){
            
           Cookies.set("myToken",data.jwt_token);
           setValues({...allValues,errorMesg : ""});

           navigate("/");
      }
      else{
        setValues({...allValues,errorMesg : data.error_msg});
      }
    }
    catch (error){

      console.log(error);
    }
    
};

return(


  
 <div className='login-cont'>
  
     <img className='login-image slide-left' src="https://img.freepik.com/premium-vector/login-concept-illustration_114360-739.jpg" width="40%"/>       
    <form onSubmit={onSubmitUser} className='shadow w-50 p-4 bg-dark text-white rounded'>
  <div className="form-group">
    <label htmlFor="exampleInputEmail1">Enter Username :</label>
    <input onChange={(e)=>setValues({...allValues,username:e.target.value})} type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <small id="emailHelp" className="form-text text-muted">We'll never share your username with anyone else.</small>
  </div>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password :</label>
    <input onChange={(e)=>setValues({...allValues,password:e.target.value})} type="password" className="form-control" id="exampleInputPassword1"/>
    <small id="emailHelp" className="form-text text-muted">Your Password will be Protected.</small>
  </div>
    <button type="submit" className="btn btn-info">Submit</button>

    <br></br>
    <b className='text-danger'>{allValues.errorMesg}</b>
</form>
 </div>

);

}

export default Login;

