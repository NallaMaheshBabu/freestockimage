import { useNavigate } from "react-router-dom";
const Logout=({onloginchange})=>{
    const navigate=useNavigate();
    onloginchange(false);
    localStorage.removeItem('token');
    navigate("/");
    }
export default Logout;
  