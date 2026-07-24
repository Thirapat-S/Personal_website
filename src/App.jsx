import Navbar from "./components/Navbar"
import Pig from "./assets/pig.svg"
import Logo from './assets/logo.svg';
import { Link } from "react-router";

function App() {
  return (
    <>
      <div className="lg:w-300 md:w-180 w-full p-2 h-fit md:mx-auto">

        <Navbar />

        <div id="home" className="w-full lg:h-fit my-10 flex flex-col items-center justify-center relative">

          <div className="top w-fit">
            <h1 className="text-7xl text-center w-70 lg:w-full">Personal website</h1>
            <div className="sup-text text-center flex justify-between font-light text-xl mt-2">
              <p>Thirapat Sisan</p>
              <p>2026</p>
            </div>
          </div>

          <div className="avatar mt-4">
            <img src={Pig} alt="pig" className="md:w-100 w-90"/>
          </div>

          <a href="#about" className="absolute lg:bottom-2 -bottom-20 animate-bounce cursor-pointer md:right-10 right-1/2 translate-x-1/2 translate-y-1/2">
            <box-icon name='down-arrow-circle' size="md"/>
          </a>

        </div>
        <div className="md:w-140 w-fit flex flex-col items-center justify-center mx-auto h-screen md:p-0 p-2">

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

          <div className="contact-content mt-10 self-start">
            <h1 className="font-bold md:text-4xl text-2xl my-2">Contact</h1>
            <ul>
              <li className="flex gap-2 items-center">
                <box-icon name="phone"/>
                <span>092-906-6064</span>
              </li>
              <li className="flex gap-2 items-center">
                <box-icon name="envelope"/>
                <span>tonpalm.workspace@gmail.com</span>
              </li>
            </ul>
          </div>

          <div id="about" ></div>
        </div>
      </div>

      <footer className="w-full h-fit p-1 border-t-2 border-gray-100">
        <div className="main-content flex items-center">
          <div className="start">
            <img src={Logo} alt="logo" className="md:w-16 w-6"/>
          </div>
          <ul className="mx-6 flex gap-3 md:text-lg text-[13px]">
            <li><a className="underline cursor-pointer text-gray-600 hover:text-black duration-200">Donation</a></li>
            <li><a className="underline cursor-pointer text-gray-600 hover:text-black duration-200">Privacy</a></li>
          </ul>
        </div>
        <div className="w-full text-center mt-2">
          <h4 className="md:text-xl text-[13px]">© 2026 Thirapat S.</h4>
        </div>
      </footer>

    </>
  )
}

export default App
