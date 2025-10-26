import React from 'react'
import {Link} from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { FaAppleAlt } from "react-icons/fa";

const Header = () => {
  return (
    <Navbar bg='success' expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/" className='fw-bold'>
          <FaAppleAlt className='fs-2 me-2 text-danger'/> <span className='text-dark'>Nutrition Planner</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='navbar-nav'/>
        <Navbar.Collapse id='navbar-nav'>
          <Nav className='ms-auto fs-5'>
            <Nav.Link as={Link} to="/" >Home</Nav.Link>
            <Nav.Link as={Link} to="/add">Add Meal</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>

    </Navbar>
  )
}

export default Header