import './index.css';
import { Link , useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import '@fortawesome/fontawesome-free/css/all.min.css';


const Header =()=>{

const navitage = useNavigate();

const onClickLogout = ()=>{

       let token = Cookies.remove('myToken')

       if(token === undefined){
              navitage("/login");
       }
        
}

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
      
       <button onClick={onClickLogout} className='btn btn-danger'>Logout</button>


</nav>
)


}


export default Header;