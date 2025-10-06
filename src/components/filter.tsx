
import { useState } from "react";
import { CourseCard } from "./course-cards";
import { SunMediumIcon, SunriseIcon, MoonIcon, MoonStarIcon } from "lucide-react";

export const Filter = () => {

    const [ showButton, setShowButton ] = useState<boolean>(false);
    const [ selected, setSelected ] = useState<string>("");

    return (
        <>
            <section className="bg-background py-20 overflow-hidden">
                <div className="container mx-auto">
                    <div className="space-y-4 text-foreground">
                        <h1 className="text-center text-5xl">Filter with Time</h1>
                        <p className="text-center text-xl">Choose the perfect time that fits your child`s schedule</p>
                        <div className="flex w-full gap-4 items-center justify-center max-w-7xl mx-auto">
                            <div className={`flex justify-between items-center w-full p-4 border rounded-xl  
                            group overflow-hidden cursor-pointer hover:bg-blue-200 drop-shadow-2xl hover:drop-shadow-blue-300 hover:border-blue-500
                            ${selected === "morning" ? "bg-blue-200 drop-shadow-blue-300 border-blue-500" : "bg-background border-gray-400"}`}
                            onClick={
                                e => {

                                    e.preventDefault();

                                    setSelected("morning");
                                }
                            }>
                                <div className="space-y-2">
                                    <h1 className="text-foreground font-medium">
                                    Morning Classes
                                    </h1>
                                    <p className="text-gray-400 text-sm">8am - 12pm</p>
                                </div>
                                <SunriseIcon className={`w-16 h-16 group-hover:translate-y-0 transition-transform duration-500 ${selected === "morning" ? "translate-y-0" : "translate-y-9"}`}/>
                            </div>
                            <div className={`flex justify-between items-center w-full p-4 border rounded-xl  
                            group overflow-hidden cursor-pointer hover:bg-yellow-200 drop-shadow-2xl hover:drop-shadow-yellow-300 hover:border-yellow-500
                            ${selected === "afternoon" ? "bg-yellow-200 drop-shadow-yellow-300 border-yellow-500" : "bg-background border-gray-400"}`}
                            onClick={
                                e => {

                                    e.preventDefault();

                                    setSelected("afternoon");
                                }
                            }>
                                <div className="space-y-2">
                                    <h1 className="text-foreground font-medium">
                                    Afternoon Classes
                                    </h1>
                                    <p className="text-gray-400 text-sm">12pm - 4pm</p>
                                </div>
                                <SunMediumIcon className={`w-16 h-16 group-hover:translate-y-0 transition-transform duration-500 ${selected === "afternoon" ? "translate-y-0" : "translate-y-12"}`}/>
                            </div>
                            <div className={`flex justify-between items-center w-full p-4 border rounded-xl  
                            group overflow-hidden cursor-pointer hover:bg-orange-200 drop-shadow-2xl hover:drop-shadow-orange-300 hover:border-orange-500
                            ${selected === "evening" ? "bg-orange-200 drop-shadow-orange-300 border-orange-500" : "bg-background border-gray-400"}`}
                            onClick={
                                e => {

                                    e.preventDefault();

                                    setSelected("evening");
                                }
                            }>
                                <div className="space-y-2">
                                    <h1 className="text-foreground font-medium">
                                    Evening Classes
                                    </h1>
                                    <p className="text-gray-400 text-sm">4pm - 8pm</p>
                                </div>
                                <MoonIcon className={`w-16 h-16 group-hover:translate-y-0 transition-transform duration-500 ${selected === "evening" ? "translate-y-0" : "translate-y-12"}`}/>
                            </div>
                            <div className={`flex justify-between items-center w-full p-4 border rounded-xl  
                            group overflow-hidden cursor-pointer hover:bg-purple-200 drop-shadow-2xl hover:drop-shadow-purple-300 hover:border-purple-500
                            ${selected === "late" ? "bg-purple-200 drop-shadow-purple-300 border-purple-500" : "bg-background border-gray-400"}`}
                            onClick={
                                e => {

                                    e.preventDefault();

                                    setSelected("late");
                                }
                            }>
                                <div className="space-y-2">
                                    <h1 className="text-foreground font-medium">
                                    Late Evening Classes
                                    </h1>
                                    <p className="text-gray-400 text-sm">8pm - 11pm</p>
                                </div>
                                <MoonStarIcon className={`w-16 h-16 group-hover:translate-y-0 transition-transform duration-500 ${selected === "late" ? "translate-y-0" : "translate-y-12"}`}/>
                            </div>
                        </div>
                        <CourseCard showButton={showButton} setShowButton={setShowButton} type="true"/>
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

