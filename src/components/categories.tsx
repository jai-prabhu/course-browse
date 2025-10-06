
import { useState } from "react";
import { CourseCard } from "./course-cards";
import Laptop from "../assets/laptop.png";
import Microphone from "../assets/microphone.png";
import Knight from "../assets/knight.png";
import Book from "../assets/book.png";
import Mobile from "../assets/mobile.png";

export const Categories = () => {

    const [ showButton, setShowButton ] = useState<boolean>(false);
    const [ selected, setSelected ] = useState<string>("");

    const categories = [
        {
            icon: Laptop,
            Title: "Coding",
            color: "bg-orange-500 border-orange-400 drop-shadow-xl drop-shadow-orange-400",
            width: "w-36"
        },
        {
            icon: Microphone,
            Title: "Public\nspeaking",
            color: "bg-green-500 border-green-400 drop-shadow-xl drop-shadow-green-400",
            width: "w-20"
        },
        {
            icon: Knight,
            Title: "Chess",
            color: "bg-yellow-500 border-yellow-400 drop-shadow-xl drop-shadow-yellow-400",
            width: "w-16"
        },
        {
            icon: Book,
            Title: "Home\nwork-help",
            color: "bg-blue-500 border-blue-400 drop-shadow-lg drop-shadow-blue-400",
            width: "w-22"
        },
        {
            icon: Mobile,
            Title: "App\nBuilding",
            color: "bg-red-500 border-red-400 drop-shadow-xl drop-shadow-red-400",
            width: "w-16"
        },
    ];

    return (
        <>
            <section className="bg-background py-20 overflow-hidden">
                <div className="container mx-auto">
                    <div className="space-y-4 text-foreground">
                        <h1 className="text-center text-5xl">Popular Categories</h1>
                        <p className="text-center text-lg">Pick what you love most! These categories have everything you need to learn something awesome</p>
                        <div className="flex items-center justify-center w-full">
                            <div className="relative grid grid-cols-5 items-strech gap-4 mt-12 justify-center w-full max-w-7xl">
                                {
                                categories.map((category, index) => {

                                    return (
                                        <div 
                                        key={index}
                                        className={`relative whitespace-pre-wrap flex justify-between gap-3 items-end rounded-2xl justify-center border px-8 pt-16 pb-4
                                        cursor-pointer ${selected === category.Title ? `${category.color} border-3 hover:brightness-110` : "border-gray-300 hover:bg-slate-100"}
                                        transition-all duration-500`}
                                        onClick={
                                            () => {
                                                setSelected(category.Title);
                                            }
                                        }>
                                            <h1 className="text-foreground text-lg text-start w-full">{ category.Title }</h1>
                                            <img
                                            style={{ scale: selected === category.Title ? `110%` : `100%` }}
                                            src={category.icon}
                                            className={`absolute ${category.width} h-auto right-2 transition-transform duration-500`}/>
                                        </div>
                                    );
                                })
                            }
                            </div>
                        </div>
                        <CourseCard showButton={showButton} setShowButton={setShowButton}/>
                        
                    </div>
                </div>
            </section>
            <div 
            style={{ opacity: !showButton ? "0%" : "100%" }}
            className="fixed top-0 w-full inset-0 left-0 min-h-screen bg-gradient-to-r from-transparent via-transparent to-white/70
            transistion-opacity duration-500 z-30 pointer-events-none">
            </div>
        </>
    );
}

