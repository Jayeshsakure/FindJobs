import './index.css';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';


const Header =()=>{

return(

<nav>
          <Link className='logo' to = "/jobs">
          <i className="fas fa-briefcase"></i>
          </Link>
    <ul className='my-nav'>
        <li className='mr-3'>
               <Link className='my-link' to ="/">Home</Link>
        </li>
        <li className='mr-3'>
               <Link className='my-link' to ="/jobs">Jobs</Link>
        </li>
        <li className='mr-3'>
               <Link className='my-link' to ="/aboutus">About us</Link>
        </li>
    
    </ul>
      
       <Link to= "/login" className='btn btn-danger'>Logout </Link>
      {/* <button className='my-link-btn'>Logout</button> */}

</nav>
)


}


export default Header;