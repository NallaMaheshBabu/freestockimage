import ImageUpload from './ImageUpload';
import { useState} from 'react';
import axios from "axios";
import './App.css';

const Diagrams=()=>{
  
      const [showChild,setshowChild]=useState(false);
       const [query, setQuery] = useState("");
       const [results, setResults] = useState([]);
       const [loading, setLoading] = useState(false);
       const [error, setError] = useState(null);
       
       const handlechange=(newlogin)=>{
        setshowChild(newlogin)
    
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

       const handleSearch = async () => {
              setLoading(true);
              setError(null);
          
              try {
                const response = await axios.post("http://127.0.0.1:8000/search/", { query });
                setResults(response.data); // Adjust based on API response
              } catch (err) {
                setError(err.response?.data?.message || "Search failed");
              }
          
              setLoading(false);
            };
    return(
        <>  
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
      <button onClick={()=>setshowChild(!showChild)}>
    upload</button>
    {showChild && <ImageUpload handle={handlechange}/>}
    </div>   

      
   <div className='position'>

   <div className='card-container' >
        {results.map((movie,index) => (
          <div key={index} className='imagebg'>
            
            <img src={movie.image} alt={movie.title} className='img-item' style={{borderRadius:'10px'}} />
            <button onClick={()=>
              downloadimage(movie.image,'name.jpg')
            } className='download' >download</button>
            
            </div>
           
        ))}
      
      </div>
      </div>
  

  
    </>
  )
}

export default Diagrams;