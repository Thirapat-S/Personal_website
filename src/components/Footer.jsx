import React from 'react'
import Logo from '../assets/logo.svg'
import { Link } from 'react-router'
import { social_links, iconMap } from './SocialLinks';

function Footer() {
    const email = "tonpalm.workspace" + "@" + "gmail.com";

    return (
        <footer className="w-full h-fit p-1 border-gray-100 relative overflow-hidden">
            <div className="main-content flex md:flex-row flex-col gap-10 m-3 min-h-60">
                <div className="start">
                    <img src={Logo} alt="logo" className="md:w-16 w-6"/>
                </div>
                <div className="navigation">
                    <h1 className="text-xl font-bold">Navigate</h1>
                    <ul>
                        <li>
                            <Link
                                className='cursor-pointer text-gray-800 hover:underline'
                                to='/'
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                className='cursor-pointer text-gray-800 hover:underline'
                                to='/#about'
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                className='cursor-pointer text-gray-800 hover:underline'
                                to='/projects'
                            >
                                Projects
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="contact">
                    <h1 className="text-xl font-bold">Contact</h1>
                    <ul>
                        <li>
                            <span>{email}</span>
                        </li>
                    </ul>
                </div>
                <div className="Donation">
                    <h1 className="text-xl font-bold">Donation</h1>
                    <ul>
                        <li>
                            <Link 
                                to="https://buymeacoffee.com/tonpalm"
                                target='_blank'
                                rel="noopener noreferrer"
                            >
                                Buy Me a Coffee
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="w-full flex items-center justify-between mt-2 p-3">
                <h4 className="md:text-base text-[13px]">© 2026 Thirapat S.</h4>
                <ul className="flex gap-2">
                    {
                        social_links.map((item) => {
                            const Iconcomponents = iconMap[item.icon];
                            if (!Iconcomponents) return null;

                            return (
                                <li key={item.id}>
                                    <Link
                                        className="w-10 h-10 flex items-center justify-center py-2 px-1 gap-2 cursor-pointer group hover:bg-gray-200 rounded-full group active:bg-black"
                                        to={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <Iconcomponents className="group-active:fill-white" size={26}/>
                                    </Link>
                                </li>
                            )
                        })
                    }
                </ul>
                <Link to="/privacy">Privacy & Policy</Link>
            </div>
            <span className='absolute md:text-[250px] text-9xl font-bold md:-bottom-30 -bottom-10 -z-10 left-1/2 -translate-x-1/2 opacity-10'>Tonpalm</span>
        </footer>
    )
}

export default Footer