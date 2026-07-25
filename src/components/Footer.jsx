import React from 'react'
import Logo from '../assets/logo.svg'
import { Link } from 'react-router'


function Footer() {
  return (
    <footer className="w-full h-fit p-1 border-gray-100">
        <div className="main-content flex items-center justify-center">
            <div className="start">
                <img src={Logo} alt="logo" className="md:w-16 w-6"/>
            </div>
            <ul className="mx-6 flex gap-3 md:text-lg text-[13px]">
                <li>
                    <Link 
                        className="underline cursor-pointer text-gray-600 hover:text-black duration-200"
                        to="https://buymeacoffee.com/tonpalm"
                        target='_blank'
                    >Donation</Link>
                </li>
                <li>
                    <Link 
                        className="underline cursor-pointer text-gray-600 hover:text-black duration-200"
                        to="/privacy"
                    >Privacy</Link>
                </li>
            </ul>
        </div>
        <div className="w-full text-center mt-2">
            <h4 className="md:text-xl text-[13px]">© 2026 Thirapat S.</h4>
        </div>
    </footer>
  )
}

export default Footer