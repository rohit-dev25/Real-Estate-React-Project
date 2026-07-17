import React from 'react'
import { testimonialsData } from '../assets/assets'
import { motion } from "motion/react";


const Testimonials = () => {
  return (
    <motion.div
    initial={{ opacity: 1, x:200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    className="py-12 px-4 sm:px-8 lg:px-16 bg-gray-25" id='Testimonials'>

      {/* Heading */}
      <div className="mb-10">
      <h1 className="text-xl sm:text-4xl font-bold mb-2 text-center">
        Customer{"  "}
        <span className=" text-gray-700 underline underline-offset-4 decoration-1 font-light">
          Testimonials
        </span>
      </h1>

        <p className="text-center text-gray-500 max-w-md mx-auto">
          Real Stories from those who found Home With Us
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 text-center"
          >

            {/* Profile Image */}
            <img
              src={item.image}
              alt={item.alt}
              className="w-20 h-20 mx-auto rounded-full object-cover mb-4 border-2 border-gray-200"
            />

            {/* Name */}
            <h2 className="text-lg font-semibold text-gray-800">
              {item.name}
            </h2>

            {/* Title */}
            <p className="text-sm text-gray-500 mb-3">
              {item.title}
            </p>

            {/* Stars */}
            <div className="flex justify-center mb-3">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={
                    i < item.rating
                      ? "text-yellow-400 text-lg"
                      : "text-gray-300 text-lg"
                  }
                >
                  ★
                </span>
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.text}
            </p>

          </div>
        ))}

      </div>
    </motion.div>
  )
}

export default Testimonials