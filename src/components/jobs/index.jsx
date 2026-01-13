/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect,useState } from 'react';
import Header from '../header';
import './index.css';
import Cookies from 'js-cookie';
import DisplayJobCard from '../displayJobCard';
import FilterSection from '../filterSection';

const Jobs = ()=>{

      const[allValues,setValues] = useState({
       
        useArr :[],
        empType :[],
        salary :"",
        userIn :""

      });

      useEffect(()=>{

const fetchJobsData = async()=>{


const token= Cookies.get("myToken");

const {empType,salary,userIn} = allValues;

console.log(empType);
const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${salary}&search=${userIn}`;


  const options = {
      method: 'GET',
      headers : {
          Authorization :`Bearer ${token}`
      }
    }

try {
     
      const response = await fetch(api,options);
      const data = await response.json();
      if(response.ok){

            setValues({...allValues,useArr :data.jobs});
      }

      else{ /* empty */ }
}

catch (error) {
      console.log(error);     
}

}
fetchJobsData();

 },[allValues.userIn,allValues.empType]);

const onChangeUserIn = (e)=>{

      if(e.key === "Enter"){

          setValues({...allValues,userIn : e.target.value});
      }
}

const changeEmpType = (value,isChecked)=>{

     if(isChecked){

      setValues({...allValues,empType : [...allValues.empType,value]});
      //add
     } 
     else{
      setValues({...allValues,empType : allValues.empType.filter(each=> each !== value)});
      //remove
     }
}

return(

 <>
 
       <Header/>

       {/* <FilterSection/>
       <DisplayJobCard/> */}

       <div className='container-fluid'>

              <div className='row'>

                  <div className='col-4'>
                        <FilterSection changeEmpType = {changeEmpType}/>
                  </div>
                  <div className='col-8'>
                        <br/>
                        <input onKeyUp={onChangeUserIn} placeholder='Please enter your job...' type="search" className='form-control border-danger ' />
                       <ul className='p-3'>{
                                
                                 allValues.useArr.map(each=> <DisplayJobCard key ={each.id} eachCard={each}/>)
                        }</ul>
                  </div>
              </div>

       </div>
 </>

);

}

export default Jobs;