import React from 'react'

const CardProfile = () => {
  return (
   <div className="min-h-screen flex items-center justify-center bg-cyan-200">
         
         
          <div className=" w-90 bg-white rounded-3xl shadow-xl p-6 text-center">
        
        {/* Avatar */}
        <div className="flex justify-center -mt-16">
          <img
            src="/public/Profile.png"
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-white shadow-md"
          />
        </div>

        {/* Name & Role */}
        <h2 className="mt-4 text-xl font-bold text-gray-800">
          PanggiYp
        </h2>
        <p className="text-sm text-gray-500">Web Developer</p>

        {/* Description */}
        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
          A kiddo who uses Bootstrap and Laravel in web development.
          Currently playing around with design via Figma
        </p>

        {/* Email Button */}
        <div className="mt-5">
          <a
            href="mailto:joeylenerivera@gmail.com"
            className="inline-block bg-indigo-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-800 transition"
          >
            PanggiYp@gmail.com
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-6 flex justify-center gap-5 text-gray-700">
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/twitter.png' className="fab fa-twitter"></img>
          </a>
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/ig.png' className="fab fa-instagram"></img>
          </a>
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/dribble-big-logo.png' className="fab fa-dribble"></img>
          </a>
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/linkedin.png' className="fab fa-linkind"></img>
          </a>
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/github.png' className="fab fa-github"></img>
          </a>
          <a href="#" className="hover:text-indigo-600">
            <img src='/public/dev.png' className="fab fa-dev"></img>
          </a>
        
        </div>

      </div>
    </div>
  
  )
}

export default CardProfile
