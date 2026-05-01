import ImageUpload from './ImageUpload';
//import  Login from './Login';
import { useState,useEffect} from 'react';
import axios from "axios";

import './App.css';


const Images=()=> {

    
      const [showChild,setshowChild]=useState(false);
       const [query, setQuery] = useState("");
       const [results, setResults] = useState([]);
       const [loading, setLoading] = useState(false);
       const [error, setError] = useState(null);
      
       const [token, settoken]=useState('')
      
  
  
       const handlechanges=(newlogin)=>{
        setshowChild(newlogin)
    
  }

  

useEffect(()=>{
    const token=localStorage.getItem('token');
    settoken(token);
    

  },[])


const  handle=async (liked,post_id)=>{
  console.log(liked,post_id)
    if (!token ){
      click(true);
  
    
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
      click(true);
    }
  }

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
    return(
        
         <div>
     
          <p className='free'>free images</p>
         
        
    <div  className="searchInput">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a images..."
       
      
      />
      <button onClick={handleSearch} disabled={loading}>
      {loading ? "Searching..." : "Search"}
       </button>
       {error && <p className='display'>{error}</p>}      
</div>
 <div className='upload'>
      <button onClick={()=>{setshowChild(!showChild);check();}}>
    upload</button>
    {showChild && <ImageUpload handle={handlechanges}/>}
    </div>  
  
  <div className='dis'>
   <div className='card-container' >
        {results.map((movie) => (
          <div key={movie.id} className='post-wrapper'>
            <div onClick={()=> {datas([movie]) ; statu(true);}}>
             <img src={movie.image} className='img-item'  alt={movie.title}/>
            
              </div>     
              
      
            
   <button onClick={()=>
              downloadimage(movie.image,'name.jpg')
            } className='download' >download</button>
      
     <img src={movie.user.profiles} className='profile'  alt={movie.title}/>{movie.user.username}        
  <button onClick={()=>handle(movie.liked,movie.id)} style={{
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    marginLeft:'20px',

    
  }}>{movie.liked  ? '❤️' : '♡'}{movie.totallikes}</button>
  

</div>
     ))}
 </div>
      </div>
</div>
 ) }
;
  
export default Images;