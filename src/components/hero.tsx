import { SearchIcon } from "lucide-react";
import Img1 from "../assets/subject1.png";
import Img2 from "../assets/subject2.png";

export const Hero = () => {

    return (
        <section className="relative flex justify-center items-center w-full min-h-[50vh] text-background overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#2f1f74] via-[#1f2364] to-[#12143c]" />
            <div className="absolute inset-0 [background:radial-gradient(120%_80%_at_50%_0%,rgba(90,49,181,0.85),rgba(90,49,181,0)_70%)]" />
            <div className="absolute inset-0 [background:radial-gradient(90%_60%_at_100%_100%,rgba(58,102,255,0.35),rgba(58,102,255,0)_60%)]" />
            <div className="absolute inset-0 [background:radial-gradient(90%_60%_at_0%_100%,rgba(255,114,210,0.25),rgba(255,114,210,0)_60%)]" />
            <div className="absolute bottom-0 left-0">
                <img
                src={Img1}
                className="w-64 h-auto ml-8"/>
            </div>
            <div className="absolute bottom-0 right-0">
                <img
                src={Img2}
                className="w-96 h-auto"/>
            </div>
            <div className="relative flex flex-col items-center justify-center gap-16">
                <div className="font-comic text-6xl text-center">
                    <h1 className="font-comic text-6xl text-center">
                        Learn a New Skill
                    </h1>
                    <h1 className="text-yellow-300 mt-2">
                        Everyday, Anytime and Anywhere
                    </h1>
                </div>
                <div className="flex items-center justify-center gap-4 w-full bg-background px-4 py-2 rounded-full">
                    <SearchIcon className="text-gray-400 ml-4"/>
                    <input
                    type="text"
                    placeholder="What do you want to learn, today?"
                    className="bg-white px-4 py-2 w-full placeholder-gray-400 text-foreground focus:outline-none text-lg"/>
                    <button className="text-background text-xl bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2
                    rounded-full cursor-pointer hover:brightness-110 hover:scale-102 transition-all duration-300">
                        Search
                    </button>
                </div>
            </div>
        </section>
    );
}