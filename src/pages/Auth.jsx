import React, { useState } from 'react'

const Auth = ({insideRegister}) => {
  const [authForm, setAuthForm] = useState({name: "",phone: "",email: "",password: "",});
  
  return (
    <div className='min-h-screen w-full flex items-center justify-center' style={{ background: "#0a0a0a" }}>
      <div className='w-130 border border-white p-8 space-y-5 rounded-2xl'>
        <h2 className='text-[rgba(212,175,55,0.6)] font-semibold text-center text-2xl'>{insideRegister ? "Register" : "Login"}</h2>

        <div className='space-y-3'>
          
          {insideRegister && 
          <>
          <div className='space-y-1'>
              <label htmlFor="name" className='text-white text-xs'>Full Name</label>
              <input className='input-style' id='name' type="text" placeholder='Enter your full name' value={authForm.name} onChange={(e) => setAuthForm({...authForm,name:e.target.value})} />
            </div>
            <div className='space-y-1'>
              <label htmlFor="phone" className='text-white text-xs'>Phone</label>
              <input className='input-style' id='phone' type="number" placeholder='Enter your phone number' value={authForm.phone}
              
              onChange={(e) => setAuthForm({...authForm, phone: e.target.value})}
                   />
            </div>
          </>
          }
          
          <div className='space-y-1'>
            <label htmlFor="email" className='text-white text-xs'>Email</label>
            <input className='input-style' id='email' type="email" placeholder='Enter your email' value={authForm.email} onChange={(e) => setAuthForm({...authForm,email:e.target.value})} />
          </div>
          <div className='space-y-1'>
            <label htmlFor="password" className='text-white text-xs'>Password</label>
            <input className='input-style' id='password' type="text" placeholder='Enter your password' value={authForm.password} onChange={(e) => setAuthForm({...authForm,password:e.target.value})} />
          </div>
        </div>

        <div className="flex flex-col justify-end text-white text-sm w-full items-end">
          {insideRegister ? (
            <p>
              Already have an account?
              <a href="/" className="text-[#d4af37] hover:underline ms-1">
                Login
              </a>
            </p>
          ) : (
            <p>
              Don’t have an account?
              <a
                href="/register"
                className="text-[#d4af37] hover:underline ms-1"
              >
                Register
              </a>
            </p>
          )}
        </div>

        {/* Button */}
        <button type="submit" className="w-full button-style">
          {insideRegister ? "CREATE" : "LOGIN"}
       </button>
      </div>
    </div>
  )
}

export default Auth