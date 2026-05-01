






const Displays=({da,sa})=>{
   


console.log(da);
    
  
    return(
        <div  >
          <p>detai information of image</p>
          <p>welcome to </p>
          
          <button onClick={()=>{sa(false)}}>close</button>
          {da.map((user)=>(
            <div key={user.id}>
                {user.title}
                <img src={user.image} alt={user.title}/>
                </div>

          ))}

          
          
              </div>
            
          
      
          
  



          


        

    )
}

export default Displays;