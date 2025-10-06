import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo.svg";

export const Header = () => {

    const router = useNavigate();

    return (
        <header className="sticky top-0 min-w-sreen max-w-screen bg-background/70 backdrop-blur-md border-gray-100 shadow-md shadow-gray-300 z-90 overflow-hidden">
            <div className="container mx-auto">
                <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center justify-center gap-8">
                        <img
                        src={Logo}
                        alt="Logo"
                        className="w-16 h-auto"/>
                        <button 
                        onClick={
                            () => {
                                router("/")
                            }
                        }
                        className="relative text-purple-600 text-lg font-semibold group cursor-pointer">
                            Course
                            <span className="absolute bottom-0 rounded-full left-0 h-1
                            bg-gradient-to-r from-purple-600 to-pink-500 w-0 group-hover:w-full transition-width duration-300" />
                        </button>
                    </div>
                    <div className="flex items-center justify-center gap-8">
                        <button 
                        onClick={
                            () => {
                                router("/")
                            }
                        }
                        className="relative text-purple-600 text-lg font-semibold group cursor-pointer">
                            Login
                            <span className="absolute bottom-0 rounded-full left-0 h-1
                            bg-gradient-to-r from-purple-600 to-pink-500 w-0 group-hover:w-full transition-width duration-300" />
                        </button>
                        <button 
                        onClick={
                            () => {
                                router("/register")
                            }
                        }
                        className="relative text-white text-lg group cursor-pointer bg-gradient-to-r from-purple-600 to-pink-500
                        rounded-full px-4 py-2 hover:brightness-110 hover:scale-103 transition-all duration-300">
                            Register for free
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}