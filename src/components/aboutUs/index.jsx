import Header from '../header';
import './index.css';

const AboutUs = ()=>{

return(

 <>
 
       <Header/>

      <div className="w-100  d-flex flex-column p-5 about-bg" >
        <div className='w-20 text-black' >
       <h1>About us Plateform.</h1>


                <h4>This job application platform connects candidates with verified companies across various industries. Users can explore job listings, learn about companies, and apply for jobs easily from one place.</h4>

       <hr></hr>

        <h1>Why Choose Us.</h1>
         
                <li>Verified and trusted job listings</li>
                <li> Simple and fast job application process</li>
                <li>Opportunities for freshers and experienced professionals</li>           
                <li>Latest job updates from top companies</li>
                <li>Remote, hybrid, and on-site job options</li>

         <hr></hr>

        <h1>For Freshers & Professionals.</h1>        
          
                <h4>Whether you are a fresher starting your career or an experienced professional looking for growth, this platform provides opportunities that match your abilities and potential.</h4>

         <hr></hr>

         <h1>Popular Job Categories.</h1>

                <li>Information Technology</li>
                <li>Software Development</li>
                <li>Data Analysis</li>
                <li>Marketing & Sales</li>
                <li>Finance & Accounting</li>
                <li>Remote Jobs</li>
          <hr></hr>      
        </div>
      </div>
 
 </>

);

}

export default AboutUs; 