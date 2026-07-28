import { useState, useEffect } from 'react';
import Logo from '../assets/logo.svg';
import 'boxicons'
import { Link } from 'react-router';
import { SiBuymeacoffee } from 'react-icons/si';

function Navbar() {

    const [popup, setPopup] = useState(false);
    
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setPopup(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <nav id="navbar" className='flex justify-between items-center relative w-full'>
            <div className="start">
                <img src={Logo} alt="Logo" className='w-17'/>
            </div>
            <div className="md:flex end hidden gap-9 items-center">
                <ul className='flex items-center justify-center gap-6'>
                    <li>
                        <Link to="/" className='text-[20px]'>Home</Link>
                    </li>
                    <li>
                        <Link to="/projects" className='text-[20px]'>Projects</Link>
                    </li>
                    <li>
                        <a href="#about" className='text-[20px]'>About</a>
                    </li>
                </ul>
                <Link
                    className="group hover:bg-black w-12.5 h-12.5 border-2 rounded-full flex justify-center items-center cursor-pointer duration-200"
                    to="https://buymeacoffee.com/tonpalm"
                    target='_blank'
                >
                    <SiBuymeacoffee className="group-hover:fill-white w-8 h-8"></SiBuymeacoffee>
                </Link>
            </div>
            <button 
                className="group md:hidden active:bg-black rounded flex items-center justify-center"
                onClick={() => {setPopup(!popup)}}
            >
                <box-icon name="list-ul" size="md" className="group-active:fill-white"></box-icon>
            </button>
            <div className={`absolute border-gray-100 -bottom-35 right-3 w-40 bg-white z-20 rounded-md border ${popup ? "block": "hidden"}`}>
                <ul className='flex flex-col'>
                    <li className='flex'>
                        <Link to="/" className='w-full py-2 text-center hover:bg-gray-200 active:bg-gray-400'>Home</Link>
                    </li>

                    <hr />

                    <li className='flex'>
                        <a href="#about" className='w-full py-2 text-center hover:bg-gray-200 active:bg-gray-400'>About</a>
                    </li>

                    <hr />

                    <li className='flex'>
                        <Link to="/projects " className='w-full py-2 text-center hover:bg-gray-200 active:bg-gray-400'>Project</Link>
                    </li>

                    <hr />

                    <li className='flex'>
                        <Link
                            className="group w-full flex items-center justify-center hover:bg-black py-2 duration-200 active:bg-white"
                            to="https://buymeacoffee.com/tonpalm"
                            target='_blank'
                        >
                            <box-icon name="coffee" className="group-hover:fill-white active:fill-black" size="md" ></box-icon>
                        </Link>
                    </li>

                </ul>
            </div>
        </nav>
    )
}

export default Navbar