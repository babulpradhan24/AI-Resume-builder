import React from 'react'
import {Link} from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { LogOut, Moon, Sun } from 'lucide-react'
import Logo from '../Logo'
const Hero = () => {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const { darkMode, toggleDarkMode } = useTheme();
    const isAuth = localStorage.getItem('arb_is_auth') === 'true';
    const storedUser = JSON.parse(localStorage.getItem('arb_current_user') || 'null');

    const handleLogout = () => {
        localStorage.removeItem('arb_is_auth');
        localStorage.removeItem('arb_current_user');
        window.location.reload();
    };


  return (
      <>
            <div className="pb-16 pt-2 dark:bg-slate-900">
                {/* Navbar */}
                <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
                    <a href="/" className="flex items-center gap-2">
                        <Logo className="w-10 h-10" />
                        <span className='text-2xl font-bold text-slate-900 dark:text-white'>C<span className="text-emerald-500">V</span>ora</span>
                    </a>

                    <div className="hidden md:flex items-center gap-8 transition duration-500 text-slate-800 dark:text-slate-300">
                        <a href="#" className="hover:text-green-600 transition">Home</a>
                        <a href="#features" className="hover:text-green-600 transition">Features</a>
                        <a href="#testimonials" className="hover:text-green-600 transition">Testimonials</a>
                        <a href="#cta" className="hover:text-green-600 transition">Contact</a>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? (
                                <Sun className="w-5 h-5 text-slate-300" />
                            ) : (
                                <Moon className="w-5 h-5 text-slate-700" />
                            )}
                        </button>
                        
                        {isAuth && storedUser ? (
                            <div className="hidden md:flex items-center gap-4">
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {storedUser.firstName || storedUser.name || 'User'}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                                <Link to='/app' className="px-6 py-2 bg-green-500 hover:bg-green-700 active:scale-95 transition-all rounded-full text-white">
                                    Dashboard
                                </Link>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-2">
                                <Link to='/login?state=register' className="hidden md:block px-6 py-2 bg-green-500 hover:bg-green-700 active:scale-95 transition-all rounded-full text-white">
                                    Get started
                                </Link>
                                <Link to ='/login?state=login' className="hidden md:block px-6 py-2 border dark:border-slate-600 active:scale-95 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all rounded-full text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white" >
                                    Login
                                </Link>
                            </div>
                        )}
                    </div>

                    <button onClick={() => setMenuOpen(true)} className="md:hidden active:scale-90 transition" >
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" className="lucide lucide-menu" >
                            <path d="M4 5h16M4 12h16M4 19h16" />
                        </svg>
                    </button>
                </nav>

                {/* Mobile Menu */}
                <div className={`fixed inset-0 z-[100] bg-black/40 text-black backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`} >
                    <a href="#" className="text-white">Home</a>
                    <a href="#features" className="text-white">Features</a>
                    <a href="#testimonials" className="text-white">Testimonials</a>
                    <a href="#contact" className="text-white">Contact</a>
                    <button onClick={() => setMenuOpen(false)} className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-green-600 hover:bg-green-700 transition text-white rounded-md flex" >
                        X
                    </button>
                </div>

                {/* Hero Section */}
                <div className="relative flex flex-col items-center justify-center text-sm px-4 md:px-16 lg:px-24 xl:px-40 text-black dark:text-white">
                    <div className="absolute top-28 xl:top-10 -z-10 left-1/4 size-72 sm:size-96 xl:size-120 2xl:size-132 bg-green-300 blur-[100px] opacity-30"></div>

                    {/* Headline + CTA */}
                    <h1 className="text-5xl md:text-6xl font-semibold max-w-5xl text-center mt-24 md:leading-[70px] dark:text-white">
                        Land Your dream job and Internships with <span className=" bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent text-nowrap">AI-powered </span> CV.
                    </h1>

                    <p className="max-w-xl text-center text-base my-7 dark:text-slate-400">Generate CV for IIT Kharagpur Internships and Placements with CVora.</p>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-4 ">
                        <Link to={isAuth ? '/app' : '/login?state=register'} className="bg-green-500 hover:bg-green-600 text-white rounded-full px-9 h-12 m-1 ring-offset-2 ring-1 ring-green-400 flex items-center transition-colors">
                            {isAuth ? 'Go to Dashboard' : 'Get started'}
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-1 size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </Link>
                    </div>
                </div>
            </div>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

                    * {
                        font-family: 'Poppins', sans-serif;
                    }
                `}
            </style>
        </>
  )
}

export default Hero