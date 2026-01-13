/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import './index.css';
import Cookies from 'js-cookie';

const employmentArr = [

{
    id: "FREELANCE",
    title : "Freelance"
}, 
{
    id :"FULLTIME",
    title :"Full Time"
},
{
    id: "PARTTIME",
    title :"Part time"
},
{
    id: "INTERNSHIP",
    title :"Internship"
}

];

const salaryArr = [
    {
        id:"1000000",
        title: "10LPA & Above"
    },
    {
        id:"2000000",
        title: "20LPA & Above"
    },
    {
        id:"3000000",
        title:"30LPA & Above"
    },
    {
        id:"4000000",
        title:"40LPA & Above"
    }
];

const FilterSection = ({changeEmpType})=>{

 const [allValues,setValues] = useState({
    profile : {}
 },[]);

const token = Cookies.get("myToken");
useEffect(()=>{

    const FetchProfile = async()=>{

        const api = "https://apis.ccbp.in/profile";

       const options = {
        method: "GET",
        headers:{
            Authorization: `Bearer ${token}`
        }

      
       }
         try  {
            
            const response = await fetch(api,options);
            const data = await response.json();
            if(response.ok){
                setValues({...allValues,profile:data.profile_details})
            }

        } 
        catch (error) {
            console.log(error);
        }


    }
FetchProfile()
}, [])

const  displayProfile = ()=>(

<div className='shadow bg-secondary text-white p-3'>
 
<img src={allValues.profile.profile_image_url} width="80px"/>
<h5>Jayesh Sakure</h5>
<p>{allValues.profile.short_bio}</p>

</div>

)

const displayEmpFilter = ()=>{

   const  changeType = (e)=>{

    changeEmpType(e.target.value,e.target.checked);

   }
    return(
        
        <ul>
            {
                
                employmentArr.map(each=> (
                <li key={each.id}>
                    <input onChange={changeType} className='mr-2' type="checkbox" value={each.id} id="each.id" />
                    <label htmlFor={each.id}>{each.title}</label>
                </li>)
                )
            }
        </ul>
    )

}

const displaySalaryFilter = ()=>{

    return(
        <ul>
            {
                salaryArr.map(each =>(
                    <li key={each.id}>
                        <input name='salary'className='mr-2' type="radio" value={each.id} id="each.id" />
                    <label htmlFor={each.id}>{each.title}</label>
                    </li>
                ))
            }
        </ul>
    )
}

return(
<div className='p-3'>
  
       {displayProfile()}
       <hr/>
       <h3>Type of Employment</h3>
       {displayEmpFilter()}
         <hr/>
         <h3>Salary Range</h3>
       {displaySalaryFilter()}

</div>
)

}
export default FilterSection;