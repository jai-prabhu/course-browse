
import { useState } from "react";
import { CourseCard } from "./course-cards";

export const Webinar = () => {

    const [ showButton, setShowButton ] = useState<boolean>(false);

    return (
        <>
            <section className="bg-background py-20 overflow-hidden">
                <div className="container mx-auto">
                    <div className="space-y-4 text-foreground">
                        <div className=" flex items-center gap-1 justify-center text-center">
                            <div className="text-purple-500 pr-1">- - - - - - - </div>
                            <div className="bg-purple-500 w-4 h-4 transform rotate-z-45"></div>
                            <h1 className="text-4xl text-foreground px-4 font-medium">Webinar Starting within 24 hours</h1>
                            <div className="bg-purple-500 w-4 h-4 transform rotate-z-45"></div>
                            <div className="text-purple-500 pl-1"> - - - - - - - </div>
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

