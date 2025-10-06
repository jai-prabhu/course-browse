
import { useState } from "react";
import { CourseCard } from "./course-cards";

export const FeaturedCourses = () => {

    const [ showButton, setShowButton ] = useState<boolean>(false);

    return (
        <>
            <section className="bg-background py-20 overflow-hidden">
                <div className="container mx-auto">
                    <div className="space-y-4 text-foreground">
                        <h1 className="text-center text-5xl">Featured Courses <span className="text-4xl">⭐</span></h1>
                        <p className="text-center text-xl">Our most loved courses that kids absolutely adore!</p>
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

