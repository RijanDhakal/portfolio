import { NavbarComponent } from "@/components/Navbar/Navbar";
import { Landing } from "./Landing";
import { About } from "./About";
import { Projects } from "../Projects";

export function LandingPage() {
    return (
        <>
            <NavbarComponent />
            <Landing />
            <About />
            <Projects />
        </>
    )
}

