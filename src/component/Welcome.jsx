import './Welcome.css'
import { Navigate, redirect, useNavigate } from "react-router-dom";




function Welcome(){
    const navigate = useNavigate();

    return(
    <div className="welcome">
        <h1>Welcome</h1>
        <p> Join ur unique platform, Explore a new Experience</p>
        <button 
        onClick= {() => navigate("/Reg")}
        className='welcomeBtn'>Register</button>
    </div>
)
}
export default Welcome
