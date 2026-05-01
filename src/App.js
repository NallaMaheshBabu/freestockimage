import './App.css';
import RegisterForm from './RegisterForm.js';
import { BrowserRouter,Routes,Route,NavLink} from 'react-router-dom';
//import Images from './Images.js';
import Diagrams from './Diagrams.js';
import Login from './Login';
import Logout from './Logout';
import { useEffect, useState } from 'react';
import Displays from './Displays.js';
import ImageUpload from './ImageUpload';
import axios from "axios";
import Dashboard from './Dashboard.js';





 
 function App(){ 
  const [login,setlogin]=useState(false);
   const [display,setdisplay]=useState(false);
   const [data,setdata]=useState([]);
   const [status,setstatus]=useState(false);
   const [results, setResults] = useState([]);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState(null);
   const [query, setQuery] = useState("");
    const [token, settoken]=useState('')
  
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

      
  
 useEffect(()=>{
    const token=localStorage.getItem('token');
    setlogin(!!token);
    settoken(token);
  },[])
   const handleSearch = async () => {
              setLoading(true);
              setError(null);
          
              try {
                const response = await axios.post("http://127.0.0.1:8000/search/", { query },
                  {
                    headers:{
                      
                      'Authorization': token ? `Token ${token}` : '',
          
                    },
                  }
                );
                setResults(response.data); // Adjust based on API response
              } catch (err) {
                setError(err.response?.data?.message || "Search failed");
              }
          
              setLoading(false);
            };


  
const handlechange=(newlogin)=>{
      setlogin(newlogin)
}

  const Parent=()=>{
  
 const [showChild,setshowChild]=useState(false);
      
      
      
      
  
  
       const handlechanges=(newlogin)=>{
        setshowChild(newlogin)
    
  }




const  handle=async (liked,post_id)=>{
  console.log(liked,post_id)
    if (!token ){
      setdisplay(true);
  
    
    }
    else{
  
    const updatedResults = results.map((movie) =>
      movie.id === post_id
        ? {
            ...movie,
            liked: !movie.liked,
            totallikes: movie.liked ? movie.totallikes - 1 : movie.totallikes + 1,
          }
        : movie
    );
    setResults(updatedResults);
    
  
    try{
      
      const url= liked ? "http://127.0.0.1:8000/unlike/" :"http://127.0.0.1:8000/like/";
      await axios.post(url,{'post_id': post_id },
        {
          headers:{
            'Content-Type':'application/json',
            'Authorization':token ? `Token ${token}` : '',

          },
        }
      );

    }
    catch(error){
      console.error("error liking post")
    }
    
  
}
}
const downloadimage=async(url,filename)=>{
    const response=await fetch(url);
    const blob=await response.blob();
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob);
    link.download=filename;
    link.click();
    URL.revokeObjectURL(link.href);

  };
  const check=()=>{
    if(!token){
      setdisplay(true);
    }
    else{
      setshowChild(!showChild);
    }
  }

      

return(
  <>
  {!isOpen&& <div>
  
   {!status &&
 <div>
     
          <p className='free'>free images</p>
         
        
   
 <div className='upload'>
      <button onClick={()=>check()}>
    upload</button>
    {error && <p className='display'>{error}</p>}      
        
      
     
    {showChild && <ImageUpload handle={handlechanges}/>}
    </div>  
  
    
  
  <div className='dis'>
   <div className='card-container' >
        {results.map((movie) => (
          <div key={movie.id} className='post-wrapper'>
             <img src={movie.user.profiles} className='profile'  alt={movie.title}/>{movie.user.username}
            <div onClick={()=> {setdata([movie]) ; setstatus(true);}}>
             <img src={movie.image} className='img-item'  alt={movie.title}/>
            
              </div>     
              <button onClick={()=>handle(movie.liked,movie.id)} style={{
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor:'pointer',
    padding:'4px',
  

    marginLeft:'10px',
    

    
  }}>{movie.liked  ? '❤️' : '🤍'}{movie.totallikes}</button>
              
      
            
   <button onClick={()=>
              downloadimage(movie.image,'name.jpg')
            } className='download' >download</button>
      
            
  
  

</div>
     ))}
 </div>
      </div>
      

</div>
 

    }
    </div>}

  </>
  );
};
return(
  <>
   <BrowserRouter>
 {status &&<div className='oo'><Displays da={data} sa={setstatus} /></div>}
    
  
  {display && <div className='own'>
  <button onClick={()=>{
    setdisplay(false)
  }}>close</button>
  <h1>please join our community for sharing your art and creativity</h1>
  <h1>if donot have account please register</h1>
  <Login onloginchange={handlechange} ondata={isOpen}/>
  </div>}
  

  <>

 
    
      
<div className='nav' >
   <div className="menu-container">
      <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
        
        <span></span>
        <span></span>
        <span></span>
          </div>

       
      </div>
  
<div className='mobile-only'>
      <NavLink to="/" className='nav-link' onClick={()=>setIsOpen(false)}>images</NavLink>
      <NavLink to="/diagramsflowchart" className='nav-link' onClick={()=>setIsOpen(false)}>diagrams </NavLink>
      <i class="fa-solid fa-search"></i>
      </div>
         
    
    

      
    
   <div className='desktop'>
      <NavLink to="/" className='nav-link' >images</NavLink>
      <NavLink to="/diagramsflowchart" className='nav-link' >diagrams</NavLink>
      <p className='searchInput'>
      <input className='input'
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a images..."
       
      
      />
      <button onClick={handleSearch} disabled={loading}>
      {loading ? "Searching..." : "Search"}
       </button>
       </p>

       

      

      {login ? (
      
        <>
        <NavLink to="/dashboard" className='nav-link' >dashboard</NavLink>
      <NavLink to="/logout" className='nav-link' >logout</NavLink>
      </>):(
        <>
        <NavLink to="/login" className='nav-link'  >login</NavLink>
        <NavLink to="/register" className='nav-link' >register</NavLink>
       </>
     )}
   
      <NavLink to="/display" className='nav-link' ></NavLink>
    
      
      </div>
      </div>
            { isOpen && (
        <div className='mobile' >  
       {login ? (
      
        <>
        <NavLink to="/dashboard" className='nav-link' onClick={()=>setIsOpen(false)}>dashboard</NavLink>
      <NavLink to="/logout" className='nav-link' onClick={()=>setIsOpen(false)}>logout</NavLink>
      </>):(
        <>
        <NavLink to="/login" className='nav-link' onClick={()=>setIsOpen(false)}>login</NavLink>
        <NavLink to="/register" className='nav-link'onClick={()=>setIsOpen(false)} >register</NavLink>
       </>
     )}
   
      </div>)}

      
      
    
  
   
</>
 <Routes>
           <Route path="/" element={<Parent/>} />
           <Route path="/diagramsflowchart" element={<Diagrams/>}/>
           <Route path="/login" element={<Login onloginchange={handlechange} ondata={isOpen}/>} />
           <Route path="/register" element={<RegisterForm ondata={isOpen}/>}  />
           <Route path="/logout"   element={<Logout onloginchange={handlechange}/>}/>
           <Route path="/display"  element={<Displays />} />
           <Route path="/dashboard"  element={<Dashboard/>} />

       </Routes>
</BrowserRouter>
  
  </>

)
    };


export default App;