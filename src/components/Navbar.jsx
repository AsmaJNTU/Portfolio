import React, { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import Contact from './Contact';
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const NavbarLink = [
        { id: 1, name: 'Home', link: "#home" },
        { id: 1, name: 'About', link: "#about" },
        { id: 1, name: 'Skills', link: "#skills" },
        { id: 1, name: 'My Project', link: "#myproject" },
    ]
    return (
        <header className='fixed top-0 left-0 w-full z-20 text-white ' data-aos='fade-up' data-aos-delay='300' >
            <div className='container mx-auto flex items-center justify-between p-5'>
                {/* {LOGO} */}
                <a href="#home" className='text-4xl font-bold italic text-white'>Portfolio</a>

                {/* Modile Menu Toggle */}
                <button className='md:hidden focus:outline-none' onClick={() => setIsOpen(!isOpen)}>
                    <FiMenu className='w-8 h-8 text-white ' />
                </button>

                {/* Desktop navigation  */}
                <nav className='hidden md:flex items-center space-x-7 '>
                    {NavbarLink.map((link) => (
                        <a href={link.link} key={link.id} className='hover:text-gray-200 text-lg'>
                            {link.name}
                        </a>
                    ))}
                    <button className='inline-flex text-white border-2 focus:outline-none px-6 py-2 hover:bg-purple-800 rounded-full text-lg' onClick={()=>alert("Sorry.. \n This path is not available..\n You can write email on.\n paraskumar5642@gmail.com")}>
                        {" "}
                        Contact{" "}
                    </button>
                </nav>
            </div>

            {/* MOdile Navigation */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-[#801b9c] absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center space-y-8 pt-16`}>
                {/* Close Button */}
                <button className='absolute top-5 right-5 text-white ' onClick={() => setIsOpen(false)}>
                    <FiX className='w-8 h-8'></FiX>
                </button>
                {/* Mobile Navigation */}
                {NavbarLink.map((link) => (
                    <a href={link.link} key={link.id} className='text-lg text-white hover:text-gray-300 ' onClick={() => setIsOpen(false)}>
                        {link.name}
                    </a>

                ))}

                {/* Contact Button */}
                
                <button className='inline-flex text-white border-2 py-2 px-6 focus:outline-none hover:bg-purple-800 rounded-full text-lg'>
                    Contact
                </button>
                

            </div>

        </header>
    )
}
