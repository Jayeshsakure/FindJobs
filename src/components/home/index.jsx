import { Link } from 'react-router-dom';
import Header from '../header';
import './index.css';

const Home = ()=>{


return(

 <>
 
    <Header/>
       <div style={{height :"100vh"}}  className="w-100  d-flex flex-column justify-content-center p-3 home-bg ">


     <div className='w-25 text-black '>
       
         <h1>Find The Job That Fits Your Life!!!</h1>

     <p>Millions of people are searching for jobs, salary details, and company reviews every day. Our platform helps job seekers find the right opportunities based on their skills,experience,and career goals.</p>
     <br></br>
     <Link to= "/jobs"  className='btn btn-info'>Find Jobs </Link>
    
</div>

       </div>
 
 </>

);

}

export default Home;