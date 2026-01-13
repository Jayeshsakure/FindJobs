import {Routes,Route} from 'react-router-dom';
import Home from './components/home';
import Login from './components/login';
import Jobs from './components/jobs';
import ProtectedRoute from './components/protectedRoute';
import NotFound from './components/notFound';
import AboutUs from './components/aboutUs';

const App = ()=>{




return (

<Routes>

  <Route path ="/" element = {<ProtectedRoute Component = {Home}/>}></Route>

  <Route path ="/login" element = {<Login/>}></Route>
  
  <Route path ="/jobs" element = {<ProtectedRoute Component = {Jobs}/>}></Route>

  <Route path ="/aboutUs" element = {<ProtectedRoute Component = {AboutUs}/>}></Route> 

  <Route path ="/*" element = {<NotFound/>}></Route>

</Routes>
);
};

export default App;