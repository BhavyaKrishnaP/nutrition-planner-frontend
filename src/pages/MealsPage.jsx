import React from 'react'
import { useState } from 'react'
import { deleteMealAPI, getMealsAPI, updateMealAPI } from '../services/allAPIs'
import Swal from 'sweetalert2'
import { useEffect } from 'react'
import { Container, Row } from 'react-bootstrap'
import MealCard from '../components/MealCard'

const MealsPage = () => {

    const [meals, setMeals] = useState([])


    const fetchMeals = async () => {
        try {
            const response = await getMealsAPI()
            setMeals(response.data)
        } catch (err) {
            console.log(err);
        }
    }

    const handleDelete = async (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This meal will be removed!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#28a745",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                await deleteMealAPI(id)
                setMeals(meals.filter((meal) => meal.id !== id))
                Swal.fire({
                    title: "Deleted!",
                    text: "Meal deleted successfully.",
                    icon: "success"
                });
            }
        });
    }

    const handleEdit = async (updateMeal) => {
        try {
            await updateMealAPI(updateMeal.id, updateMeal)
            setMeals(meals.map((m) => (m.id === updateMeal.id ? updateMeal : m)))
            Swal.fire({
                title: "Updated!",
                text: "Meal updated successfully.",
                icon: "success"
            });
        } catch (err) {
            console.log(err);

        }
    }

    useEffect(() => {
        fetchMeals()
    }, [])

    return (
        <div>
            <Container className='py-4'>
                <h2 className="text-center mb-4 text-success">Your Added Meals</h2>

                <Row>
                    {meals.length > 0 ? (meals.map((meal) => (<MealCard key={meal.id} meal={meal} onEdit={handleEdit} onDelete={handleDelete} />))) : (
                        <p>No Meals Added..</p>
                    )}
                </Row>
            </Container>
        </div>
    )
}

export default MealsPage