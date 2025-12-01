import { Navigate, redirect, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Dashboard = () => {
    
    const navigate = useNavigate();
    const [user, setUser] = useState(null)
    console.log("user:",user);

    useEffect(() => {
       const storedUser = JSON.parse(localStorage.getItem("currentUser"))

       if (!storedUser){
        navigate("/login")
       }else{
        setUser(storedUser)
       }
    }, [navigate])

    const handleLogout = () =>{
        localStorage.removeItem("currentUser")
        navigate("/login")
    }
    return user? (
        <div style={{margin:"10px", textAlign:"center", lineHeight:"60px"}}>
            <h1>Welcome, {user.firstName}!</h1>
            <h2>These are Your Details </h2>
            <p><strong>Name:</strong>{user.firstName} {user.lastName} </p>
            <p><strong>Email:</strong>{user.email} </p>
            <button 
            style={{padding:"2px"}}
            onClick= {handleLogout}
            className='logoutBtn'>Log out</button>
        </div>
    ):(
        <p>Loading...</p>
    )
}

export default Dashboard;