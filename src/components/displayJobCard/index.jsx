import './index.css';
import { FaStar } from "react-icons/fa";
import { FaLocationDot,FaBriefcase} from "react-icons/fa6";

// {
//   "jobs": [
//     {
//       "company_logo_url": "https://assets.ccbp.in/frontend/react-js/jobby-app/facebook-img.png",
//       "employment_type": "Full Time",
//       "id": "d6019453-f864-4a2f-8230-6a9642a59466",
//       "job_description": "We’re in search of a Back-End Software Engineer that specializes in server-side components. In this role, you’ll primarily work in NodeJs, SQL Lite, Python, AWS and GO and will bring a depth of knowledge on basic algorithms and data structures. As a Back-End Engineer, you might be architecting new features for our customers.",
//       "location": "Bangalore",
//       "package_per_annum": "21 LPA",
//       "rating": 4,
//       "title": "Backend Engineer"
//     }
//     ...
//   ],


const DisplayJobCard = ({eachCard}) =>{



return(

    <li style={{listStyle:"none"}} className='p-3 mb-4 shadow rounded cardsmll'>

        <div className='d-flex'>

<img src={eachCard.company_logo_url} width="70px" />
<br></br>
<div>
    <h4 className='ml-2'>{eachCard.title}</h4>
     <FaStar className='ml-2' style={{color:'yellow'}}/>
     <span className='ml-1'>{eachCard.rating}</span>
</div>

    </div>
    <br/>
  
    <div className='d-flex justify-content-between'>
        <div>
            <FaLocationDot />
            <span>{eachCard.location}</span>

            <FaBriefcase className='ml-4'/>
            <span className='ml-1'>{eachCard.employment_type}</span>
        </div>
        <h5>{eachCard.package_per_annum}</h5>
    </div>


    <hr style={{backgroundColor:"white"}} />
    <h4>Description</h4>
    <p>{eachCard.job_description}</p>
    </li>
)

};

export default DisplayJobCard;