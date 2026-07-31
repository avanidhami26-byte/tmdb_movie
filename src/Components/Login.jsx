import {React,useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { Navigate,useNavigate } from 'react-router-dom'

export const Login = () => {

  let unm = "avani388@gmail.com"
  let pass = "pass@123"
  
  const [userData, setUserData] = useState({
    email:"",
    password:""
  })
  const [error,setError] = useState({})
  const Navigate = useNavigate()

  const handleFormSubmit=(e)=>{
    
    e.preventDefault()
    let newError={}

    if(!userData.email){
      newError.email="Email is required."
    }

    if(!userData.password){
      newError.password="Password is required."
    }

    if(Object.keys(newError).length>0){
      return setError(newError)
    }

    if(userData.email.trim()===unm && userData.password.trim()===pass){
      localStorage.setItem("isLogin","true")
      Navigate("/")
    }
    else{
      alert("Invalid Details.")
    }

    setError({})
    setUserData({email:"",password:""})

  }

  const handleUserData=(e)=>{
    const {name,value}=e.target
    setUserData((prev)=>({...prev,[name]:value}))
  }

  return (
    <div className='row'>
      <div className='col-sm-4'></div>
      <div className='col-sm-4'>
        <form onSubmit={handleFormSubmit} className='rounded p-2 m-3 border border-1 border-black'>
          <h2>Login Form</h2>
          <Form.Group controlId='formBasicEmail' className='mb-3'>
            <Form.Label>Email</Form.Label>
            <Form.Control type='email' placeholder='Enter Email...' name='email' value={userData.email}
              onChange={handleUserData} isInvalid={error.email}
            />
            <Form.Control.Feedback type='invalid'>{error.email}</Form.Control.Feedback>
          </Form.Group>
          
          <Form.Group controlId='formBasicPassword' className='mb-3'>
            <Form.Label>Password</Form.Label>
            <Form.Control type='password' placeholder='Enter Password...' name='password' value={userData.password}
              onChange={handleUserData} isInvalid={error.password}
            />
            <Form.Control.Feedback type='invalid'>{error.password}</Form.Control.Feedback>
          </Form.Group>

          <Button type='submit' variant='primary' className='d-flex m-auto text-center'>Login</Button>
        </form>
      </div>
      <div className='col-sm-4'></div>  
    </div>
  )
}
