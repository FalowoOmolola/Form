import { useState } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGoogle } from 'react-icons/fa'
import './Login.css'
import { Navigate, redirect, useNavigate } from "react-router-dom";


const LoginForm = () => {
    
    const navigate = useNavigate();
  

    const [formData, setFormData] = useState({
        email:"",
        password: ""
})

    const [errors, setErrors] = useState({
        email:"",
        password:"",
        general:""
})

    const validateEmailRegex = /^\S+@\S+\.\S+$/;

    const handleChange = (e) =>{
        const{name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        setErrors(prev => ({
            ...prev,
            [name]: "",
            general:""
        }))
    }

    const validateForm = () =>{
        let isValid = true;
        const newErrors = { ...errors}

        if (!formData.email){
            newErrors.email = "Email is required"
            isValid = false
        }else if (!validateEmailRegex.test(formData.email)) {
            newErrors.email = "please enter a valid Email"
            isValid = false
        }
        if (!formData.password){
            newErrors.password = "Password is required"
            isValid = false
        }else if (formData.password.length < 6){
            newErrors.password = "password must be at least 6 characters"
            isValid = false
        }
        setErrors(newErrors)
        return isValid
    }
        
    const handleSubmit = async (e) => {
        e.preventDefault()
        if(!validateForm()) return;
        
        const users = JSON.parse(localStorage.getItem("registeredUser")) || [];

        const user = users.find(
            u => u.email === formData.email.trim() && u.password == formData.password.trim()
        )

        if (user){
            localStorage.setItem("currentUser", JSON.stringify(user))
            navigate("/dashboard")
        }else{
            setErrors("invalid email or password")
        }
        }
    
    return (
        <div className="login">
            <p>{errors.general && errors.general}</p>
            <h2 className="title">Login</h2>
            <form
            className="loginForm"
            onSubmit={handleSubmit}>
                <label>Email:</label>
                    <input
                    className="regInput"
                    type = 'email'
                    name = 'email'
                    value = {formData.email}
                    onChange={handleChange}
                    placeholder="Enter your Email"/>
                    <p>{errors.email && errors.email}</p>

                    <label>Password:</label>
                    <input
                    className="regInput"
                    type = 'password'
                    name = 'password'
                    value = {formData.password}
                    onChange={handleChange}
                    placeholder="password">
                    </input>
                    <p>{errors.password && errors.password}</p>
                <a href="/">forgot password?</a>
                <button
                    className="loginBtn"
                    type="submit">Login</button>
                <p className="social-icon">Or Login with <FaGoogle /> <FaFacebook /> <FaInstagram /> <FaLinkedin /> </p>
            </form>
        </div>
    )

}
export default LoginForm