import React from 'react'
import { FaHome } from "react-icons/fa";
import Typewriter from 'typewriter-effect';
const Slider = () => {
  return (
    <>
      <div className="row bg py-5" style={{ minHeight: "400px" }}>
        <div className="col-10 mx-auto">
          <div className="row d-flex align-items-center">
            {/* Text Content */}
            <div className="col-sm-6  mb-4 ">
              <p className="fs-5">
                <FaHome className="me-2 ic" />
               Real Estate Agency
              </p>
              <b className="typewriter"> 
                <Typewriter
                  options={{
                    strings: ['Find the exciting Dream House.'],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </b>
              <p className='mt-3'>
              <em>
              A dream house is essentially the home that someone imagines as perfect for themselves a place where they feel most comfortable, happy, and at peace.          
              It’s not just about size or luxury; it’s about personal desires, comfort, style, and lifestyle.</em>
              </p>
              <button className="btn btn1">Make An Enquiry</button>
            </div>

            {/* Image Content */}
            <div className="col-sm-6  text-center">
              <img
                src="/img/3.png"
                alt="Real Estate"
                className="img-fluid rounded "
                style={{ maxHeight: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Slider
