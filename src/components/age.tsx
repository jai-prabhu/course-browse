import { useState } from "react";

export const Age = () => {

    const [ selectedAge, setSelectedAge ] = useState<number>(0);

    return (
        <section className="bg-background my-28 max-w-screen">
            <div className="container mx-auto">
                <div className="flex flex-col gap-4 text-center text-foreground">
                    <h1 className="text-5xl tracking-wide">
                        How Old Are You ? 
                    </h1>
                    <p className="text-xl">
                        Pick your age and find the perfect course just for you!
                    </p>
                    <div className="flex items-center justify-center gap-4 mt-8">
                        {
                            generateAge(1, 20, 1).map(data => {

                                return (
                                    <div 
                                    key={data.age}
                                    className={`px-4 py-2 border-3 rounded-lg text-foreground
                                    ${ data.color } cursor-pointer hover:brightness-110 hover:scale-102 transition-all duration-300 text-sm
                                    `}
                                    onClick={
                                        e => {
                                            e.preventDefault();
                                            
                                            setSelectedAge(data.age);
                                        }
                                    }
                                    style={
                                        { backgroundColor: selectedAge !== data.age ? 'transparent' : ``}
                                    }>
                                        <h1>
                                            { data.age + "-" + (data.age + 1)}   
                                        </h1>
                                        <h1>
                                            Years
                                        </h1>
                                    </div>
                                );
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    );
}

const generateAge = (start: number, end: number, step: number): { age: number, color: string }[] => {

    const values: { age: number, color: string }[] = [];
    for (let i = start; i < end; i += step) {
        let color = "";
        
        if (i > 0 && i < 4) color = "bg-yellow-300 border-yellow-300";
        else if (i > 3 && i < 7) color = "border-orange-400 bg-orange-400";
        else if (i > 6 && i < 11) color = "border-pink-400 bg-pink-400";
        else if (i > 10 && i < 16) color = "border-green-400 bg-green-400";
        else color = "bg-blue-400 border-blue-400"

        values.push({ age: i,  color: color});
    }
    return values;
}