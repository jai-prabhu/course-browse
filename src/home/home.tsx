import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { Age } from "../components/age";
import { NewLaunches } from "../components/new-launches";
import { FeaturedCourses } from "../components/featured-courses";
import { Teachers } from "../components/teachers";
import { Webinar } from "../components/webinar";
import { Categories } from "../components/categories";
import { Filter } from "../components/filter"

export default function Home() {

    return (
        <div className="max-w-screen w-full min-h-screen bg-background font-sans">
            <Header />
            <Hero />
            <Age />
            <NewLaunches />
            <FeaturedCourses />
            <Teachers />
            <Webinar />
            <Categories />
            <Filter />
        </div>
    );
}