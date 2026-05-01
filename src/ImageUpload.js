import React, { useState,useEffect} from 'react';
import axios from 'axios';

const ImageUpload = ({handle}) => {
    const [image, setImage] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [token,settoken]=useState('')

    useEffect(()=>{
        const token=localStorage.getItem('token');
        settoken(token);
      },[])

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };
   const handleclose=()=>{
    handle(false)
   }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('image', image);  // Image comes first
        formData.append('title', title);
        formData.append('description', description);

        try {
            const response = await axios.post('http://127.0.0.1:8000/upload/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization':token ? `Token ${token}` : '',
                },
            });
            console.log(response.data);
            alert('Image uploaded successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to upload image.');
        }
    };

    return (
        <div className='uploaddisplay' >
            <h2>Upload Image</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label style={{fontSize:'20px'}}>Image:</label>
                    <input
                        type="file"
                        onChange={handleImageChange}
                        
                        required
                        style={{ width: "100%", padding: "8px" ,backgroundColor:'#eaeaea'}}
                    />
                </div>
                <div>
                    <label style={{fontSize:'20px'}}>Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        style={{ width: "100%", padding: "8px" ,backgroundColor:'#eaeaea',border:'1px solid black'}}
                    />
                </div>
                <div>
                    <label style={{fontSize:'20px'}}>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        style={{ width: "100%", padding: "8px" ,backgroundColor:'#eaeaea'}}
                    />
                </div>
                <button  style={{borderRadius:'3px'}} type="submit">Upload</button>
                <button style={{borderRadius:'3px',marginLeft:'20px'}} onClick={handleclose}>close</button>
            </form>
        </div>
    );
};

export default ImageUpload;