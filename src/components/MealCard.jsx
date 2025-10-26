import React from 'react'
import { Button, Card } from 'react-bootstrap'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Modal from '@mui/material/Modal';
import { useState } from 'react';
import { Box, TextField } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 300,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  borderRadius: '10px',
  p: 4,

};


const MealCard = ({ meal, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const [editedMeal, setEditedMeal] = useState(meal)
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setEditedMeal({ ...editedMeal, [e.target.name]: e.target.value })
  }

  const handleUpdate = () => {
    onEdit(editedMeal)
    handleClose()
  }
  return (
    <div className='col-md-4'>
      <Card className='container shadow-lg mb-3'>
        <Card.Body>
          <strong className='text-info'>{meal.dateAdd || "-"}</strong> <br />
          <Card.Title className='fw-bold text-success'>{meal.mealName}</Card.Title>

          <Card.Text>
            <strong>Category:</strong>{meal.category} <br />
            <strong>Calories:</strong>{meal.calories} kcal <br />
            <strong>Protein:</strong>{meal.protein} g <br />
            <strong>Carbs:</strong>{meal.carbs} g <br />
            <strong>Fats:</strong>{meal.fats} g
          </Card.Text>
          <div className="d-flex justify-content-end flex-wrap">
            <Button onClick={handleOpen} variant='outline-success' className='me-2 mb-2'><FaEdit /></Button>
            <Button onClick={() => onDelete(meal.id)} variant='outline-danger' className='me-2 mb-2'><MdDelete /></Button>
          </div>
        </Card.Body>
      </Card>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <h5 className="text-success text-center mb-3">Edit Meal</h5>
          <TextField className='mb-3' label="Meal Name" name='mealName' value={editedMeal.mealName} onChange={handleChange} />
          <TextField className='mb-3' label="Category" name='category' value={editedMeal.category} onChange={handleChange} />
          <TextField className='mb-3' label="Calories" name='calories' value={editedMeal.calories} onChange={handleChange} />
          <TextField className='mb-3' label="Protein" name='protein' value={editedMeal.protein} onChange={handleChange} />
          <TextField className='mb-3' label="Fats" name='fats' value={editedMeal.fats} onChange={handleChange} />
          <div className="text-center mt-3">
            <Button variant='warning' onClick={handleUpdate}>Update</Button>
          </div>
        </Box>
      </Modal>

    </div>
  )
}

export default MealCard 