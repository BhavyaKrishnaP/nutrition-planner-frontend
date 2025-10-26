import React from 'react'
import { Container } from 'react-bootstrap'
import MealForm from '../components/MealForm'
import Swal from 'sweetalert2'
import { addMealAPI } from '../services/allAPIs'
import { useNavigate } from 'react-router-dom'


const AddMeal = () => {
  const navigate = useNavigate()

  const handleAddMeal = async (meal) => {
    
    try {
      const mealWithDate = {
      ...meal, dateAdd: new Date().toDateString()
    }
      const response = await addMealAPI(mealWithDate)

      if (response.status >= 200 && response.status < 300) {
        Swal.fire(
          "Success!", `${meal.mealName} added successfully!`, "success"
        );
        navigate("/meals")
      }
    }catch(error){
      Swal.fire(
          "Error!", "Unable to add meal, Try again!", "error"
        );
        console.log(error);
          
    }
}




  return (
    <div>
      <Container className='py-4'>
        <h2 id='addmealHead' className='text-center text-info mb-4'>Add a New Meal</h2>
        <MealForm onSubmit={handleAddMeal} />
      </Container>
    </div>
  )
}

export default AddMeal