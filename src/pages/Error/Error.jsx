import React from 'react'

import err from '../../assets/error-404.png'


const Error = () => {
 
  return (
       <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
    
          <div className="max-w- w-full p-8 md:p-12  text-center">
            <div className="mx-auto mb-8 w-64 h-64 flex items-center justify-center">
              
              <img 
                src={err}
                alt="Angry Cat Not Found Illustration" 
                className="max-w-full max-h-full"
              />
            </div>
    
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4 tracking-wider">
              OPPS!! PAGE NOT FOUND
            </h1>
    
            <p className="text-gray-600 text-lg mb-8">
              The App you are requesting is not found on our system. please try another apps
            </p>
    
          
            <button 
              onClick={() => window.location.href = "/apps"}
              className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
            >
              Go Back!
            </button>
    
          </div>
        </div>

  )
}

export default Error