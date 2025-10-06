
import { useState } from "react";
import { CourseCard } from "./course-cards";
import { Badge } from "./badge";
import { Avatar } from "./avatar";
import TeacherImg from "../assets/teacher.png";

export const Teachers = () => {

    const [ showButton, setShowButton ] = useState<boolean>(false);

    const courses = [
        "Computer science",
        "English",
        "Early Educator",
        "Coding",
        "Computer Science",
        "Computer Science"
    ]

    return (
        <>
            <section className="bg-slate-50 py-20 overflow-hidden">
                <div className="container mx-auto">
                    <div className="space-y-4 text-foreground">
                        <h1 className="text-center text-5xl">Learn From Top Teachers</h1>
                        <p className="text-center text-xl">Expert instructors who make learning fun and engaging for every child</p>
                            <div className="flex items-center justify-center">
                                <div className="relative grid grid-cols-6 items-center gap-4 mt-12 justify-center w-full max-w-7xl">
                                    {
                                    courses.map((course, index) => {

                                        return (
                                            <div 
                                            key={index}
                                            className="relative flex flex-col  gap-3 items-center rounded-2xl justify-center border border-gray-300 p-6">
                                                <h1 className="text-foreground text-lg font-medium">Andy Brew</h1>
                                                <p className="text-gray-400 text-xs">M.Sc, B.Ed | 15+ years</p>
                                                <p className="text-gray-400 text-xs">1000+ students</p>
                                                <Badge type="default">
                                                    { course }
                                                </Badge>
                                                <div className="absolute -top-10">
                                                    <Avatar src={TeacherImg} size={16}/>
                                                </div>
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

