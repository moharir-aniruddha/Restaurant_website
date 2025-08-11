import React from 'react'
import { Link } from 'react-router-dom'
import {HiArrowNarrowRight} from "react-icons/hi"
const NotFound = () => {
  return (
    <>
      <section className='notFound'>
        <div className="container">
          <img src="/notFound.svg" alt="not found" />
          <h1>LOOKS LIKE YOU ARE LOST</h1>
          <p>It seems that you are not able to find the required page</p>
          <Link to={"/"}>
          Back to Home 
          <span>
            <HiArrowNarrowRight/>
          </span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default NotFound
