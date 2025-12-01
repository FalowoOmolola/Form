import { useState } from "react";
import './Reg.css'
import { Navigate, redirect, useNavigate } from "react-router-dom";


    
function Reg() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName:"",
        lastName:"",
        email:" ",
        password: ""
})

    const [errors, setErrors] = useState({
        firstName: "",
        lastName:"",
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

        if (!formData.firstName.trim()){
            newErrors.firstName = "First name is required"

            isValid = false
        }
        if (!formData.lastName.trim()){
            newErrors.lastName = "last name is required"
            isValid = false
        }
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
        
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!validateForm()) return;
        
        const users = JSON.parse(localStorage.getItem("registeredUser")) || [];

        const exists = users.some(u => u.email === formData.email.trim())
        
        if (exists){
            setErrors("Email alrady registered")
            return;
        }
        const newUser ={
            firstName: formData.firstName.trim(),
            lastName:formData.lastName.trim(),
            email:formData.email.trim(),
            password:formData.password.trim(),
        }

        users.push(newUser);
        localStorage.setItem("registeredUser",JSON.stringify(users))
        localStorage.setItem("currentUser",JSON.stringify(newUser))

        navigate("/dashboard")
}

    return(
        <div className="regContainer">
            <div className="reg">
                <p>{errors.general && errors.general}</p>
                <h2 className="title">Sign Up</h2>
                <form 
                className="regForm"
                onSubmit = {handleSubmit}>
                    <label>First Name:</label>
                    <input
                    className="regInput"
                    type = 'firstName'
                    name = 'firstName'
                    value = {formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"/>
                    <p>{errors.firstName && errors.firstName}</p>

                    <label>Last Name:</label>
                    <input
                    className="regInput"
                    type = 'lastName'
                    name = 'lastName'
                    value = {formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"/>
                    <p>{errors.lastName && errors.lastName }</p>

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

                    <button 
                    className="regBtn"
                    type="login">Sign Up</button>
                    <p className="regp">already have an account? <a href={`/`}>Login</a></p>
                </form>
            </div>
        </div>
    )
    
}

export default Reg