import React from 'react';
import Logo from '../assets/logo.svg';
import 'boxicons'

function Navbar() {
  return (
    <nav id="navbar" className='flex justify-between'>
        <div className="start">
            <img src={Logo} alt="Logo" className='w-17'/>
        </div>
        <div className="end flex gap-9 items-center">
            <ul className='flex items-center justify-center gap-4'>
                <li><a href="#home" className='text-[20px]'>Home</a></li>
                <li><a href="#about" className='text-[20px]'>About</a></li>
            </ul>
            <a 
                className="group hover:bg-black w-12.5 h-12.5 border-2 rounded-full flex justify-center items-center cursor-pointer duration-200"
                href="https://buymeacoffee.com/tonpalm"
                target='_blank'
            >
                <box-icon name="coffee" className="w-10 h-10 group-hover:fill-white" ></box-icon>
            </a>
        </div>
    </nav>
  )
}

export default Navbar