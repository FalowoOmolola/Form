import LoginForm from "../component/loginForm"
import Welcome from "../component/Welcome"

const Login = ()=>{
    return(
        <>
         <div className='main'>
        <div className='formContainer2'>
          <Welcome />
        </div>
        <div className='formContainer1'>
          <LoginForm />
        </div>
      </div></>
    )
}

export default Login