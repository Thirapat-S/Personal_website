import Navbar from "../components/Navbar"
import Pig from "../assets/pig.svg"
import Logo from '../assets/logo.svg';
import { Link } from "react-router";
import Footer from "../components/Footer";
import SocialLinks from "../components/SocialLinks";
import { IoMailSharp } from "react-icons/io5";
import { BsFillArrowDownCircleFill } from "react-icons/bs";

function Home() {

    const email = "tonpalm.workspace" + "@" + "gmail.com";

    return (
        <>
            <div id="home" className="w-full lg:h-fit my-10 flex flex-col items-center justify-center relative">
                <div className="top w-fit">
                    <h1 className="text-7xl text-center w-70 lg:w-full">Personal website</h1>
                    <div className="sup-text text-center flex justify-between font-light text-xl mt-2">
                        <p className="flex flex-col items-baseline">
                            <span>Thirapat Sisan</span>
                            <span className="text-[13px] font-light text-gray-400">Nakhon Ratchasima, Thailand (GMT+7)</span>
                        </p>
                        <p>2026</p>
                    </div>
                </div>

                <div className="avatar mt-4">
                    <img src={Pig} alt="pig" className="lg:w-150 md:w-100 w-90"/>
                </div>

                <a href="#about" className="absolute lg:bottom-2 -bottom-20 animate-bounce cursor-pointer md:right-10 right-1/2 translate-x-1/2 translate-y-1/2">
                    <BsFillArrowDownCircleFill size={40}/>
                </a>

            </div>
            <div className="md:w-140 w-fit flex flex-col items-center justify-center mx-auto mt-30 h-screen md:p-0 p-2">

                <div className="about-content w-fit">
                    <h1 className="font-bold md:text-4xl text-2xl my-2">About me</h1>
                    <p className="md:text-xl md:text-black text-gray-500 text-[16px] leading-relaxed space-y-4 wrap-break-word w-fit">
                        I'm Tonpalm, a first-year Computer Engineering student at SUT who's into both hardware and software.

                        <br />
                        <br />

                        Right now my toolkit includes Python, C, Java, and JavaScript, plus HTML/CSS for building web stuff like this site.
                        
                        <br />
                        <br />
                        
                        Still early days, but I'm having fun figuring out how things work — from the metal up to the browser
                    </p>
                </div>

                <div className="contact-content mt-10 self-start w-full">
                    <h1 className="font-bold md:text-4xl text-2xl my-2">Contact</h1>
                    <ul className="flex flex-col gap-2">
                        <li className="flex items-center py-2 px-1 gap-2 w-full">
                            <Link
                                className="flex items-center py-2 px-1 gap-2 cursor-pointer group hover:bg-gray-200 rounded w-full group active:bg-black"
                                to={`mailto:${email}`}
                            >
                                <IoMailSharp className="group-active:fill-white" size={30} />
                                <span className="group-active:text-white">{email}</span> 
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="social-links mt-10 self-start w-full">
                    <h1 className="font-bold md:text-4xl text-2xl my-2">Social Links</h1>
                    <SocialLinks />
                </div>
                
                <div id="about" ></div>
            </div>
        </>
    )
}

export default Home