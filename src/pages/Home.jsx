import React from 'react'
import { Button, Container } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()

  return (
    <div className='d-flex justify-content-center align-items-center'
    style={{
      height:"100vh",
      backgroundImage:"url('https://media.istockphoto.com/id/1128902732/vector/vegetables-hand-drawn-seamless-pattern.jpg?s=612x612&w=0&k=20&c=1mtF2otfvE_nMLOEVoYSGRIHK0fGDGgmT9ydCDEAKyM=')",
      backgroundSize:"cover"
    }}>
      <Container className='border rounded shadow-lg py-4 m-4  w-50 text-center border-success bg-light '>
        <h1 className='fw-bold text-center' id='homeHead'>Welcome to Nutrition Planner</h1>
        <p className='fs-5 text-center'>Track your daily meals, monitor nutrients, and stay Healthy!</p>
        <Button variant='success' onClick={()=>navigate("/add")}>Get Started</Button>
      </Container>
    </div>
  )
}

export default Home