import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='bg-success text-center p-4'>
        <h3>Contact Us</h3>
        <div className='d-flex justify-content-center align-items'>
          <h6 className='mt-4 text-light'>
            <MdEmail className='fs-4 me-3 text-dark' />nutriplanner@gmail.com
            <FaPhone className='fs-4 me-3 ms-3 text-dark' />9022116531
          </h6>
  
        </div>
        <div className="d-flex justify-content-center align-items-center mt-3">
          <FaWhatsapp className='fs-4 me-3' id='icons'/>
          <FaLinkedinIn className='fs-4 me-3' id='icons'/>
          <FaInstagram className='fs-4 me-3' id='icons'/>
        </div>
        <p className='mt-4 fw-bold text-light'>&#169; Designed & Built with 🍎 Nutrition Planner | Eat Smart, Live Better 🤍</p>
      

    </div>
  )
}

export default Footer