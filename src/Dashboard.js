/*import { useState,useEffect } from "react";
import axios from "axios";

const Dashboard=()=>{
    const [data,setdata]=useState({});
    const [post,setpost]=useState([]);
    
     const token=localStorage.getItem('token');
  
    
  console.log(isempty)
  useEffect(()=>{
    
   
 
  

       
      
              try {
                const res=   axios.get("http://127.0.0.1:8000/profile/", 
                  {
                    headers:{
                      
                      'Authorization': token ? `Token ${token}` : '',
          
                    },
                  }
                )
                
                  console.log('data from',res.data);
              
                setdata(res.data);
                console.log(res.data);
               } // Adjust based on API response
               catch (err) {
                console.error(err.message);
                
                
              
            }
        
          
       
       
       },[]);


      
    
   
 
   
        


    return(
      
        <div>
            {!isempty  && <div>
            <img src={data.profiles} className="design" alt={data.username}/>
            <p className="user">
            {data.username}
            </p>
            
            
            <hr></hr>
          <h1> {post.length}post uploaded by {data.username}</h1>
            </div>
}
            <div className='card-container' >
            {
              post.map((da,index)=>(
        <div key={index} className='post-wrapper'>
           <img src={da.image} className='img-item' alt={da.id}/>
        </div>        
              ))
            }
            </div>
            
  
                  
</div>
        

    
    )};
export default Dashboard;*/