import React, { useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap';

const MealForm = ({ onSubmit }) => {
  const [meal, setMeal] = useState({
    mealName: "",
    category: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: ""
  });

  

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(meal)
    setMeal({
      mealName: "",
      category: "",
      calories: "",
      protein: "",
      carbs: "",
      fats: ""
    })
  }

  const handleChange =(e)=>{
    setMeal({...meal,[e.target.name]:e.target.value})
  }

  return (
    <div>
        <Container className='my-5'>
          <Row className='justify-content-center'>
            <Col xs={12} md={8} lg={12}>
              <Form onSubmit={handleSubmit} className='p-4 shadow-lg rounded m-5'>
                <h3 className='text-center mb-4 text-success' id='formHead'>Add Meal</h3>
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Meal Name</Form.Label>
                  <Form.Control type='text' name='mealName' value={meal.mealName} onChange={handleChange} required></Form.Control>
                </Form.Group>
        
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Category</Form.Label>
                  <Form.Select name='category' value={meal.category} onChange={handleChange} required>
                    <option value="" className='bg-success'>Select</option>
                    <option className='bg-success'>Breakfast</option>
                    <option className='bg-success'>Lunch</option>
                    <option className='bg-success'>Dinner</option>
                    <option className='bg-success'>Snacks</option>
                  </Form.Select>
                </Form.Group>
        
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Calories (kcal)</Form.Label>
                  <Form.Control type='number' name='calories' value={meal.calories} onChange={handleChange} required></Form.Control>
                </Form.Group>
        
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Protein (g)</Form.Label>
                  <Form.Control type='number' name='protein' value={meal.protein} onChange={handleChange} required></Form.Control>
                </Form.Group>
        
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Carbs (g)</Form.Label>
                  <Form.Control type='number' name='carbs' value={meal.carbs} onChange={handleChange} required></Form.Control>
                </Form.Group>
        
                <Form.Group className='mb-3'>
                  <Form.Label className='fw-bold'>Fats (g)</Form.Label>
                  <Form.Control type='number' name='fats' value={meal.fats} onChange={handleChange} required></Form.Control>
                </Form.Group>

                <div className='text-center'><Button variant='success' type='submit' className='px-2 py-2 text-dark fw-bold'>Save Meal</Button></div>
        
              </Form>
            </Col>
          </Row>
        </Container>
    </div>
  )
}

export default MealForm