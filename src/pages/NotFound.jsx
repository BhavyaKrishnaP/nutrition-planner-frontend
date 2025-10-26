import React from 'react'
import { Container } from 'react-bootstrap'

const NotFound = () => {
  return (
    <div>
      <Container className='py-4 text-center'>
        <h2 className="text-danger fw-bold">Page Not Found</h2>
        <p className='fs-5'>The page you are searching for does not exist..❌ </p>
      </Container>
    </div>
  )
}

export default NotFound