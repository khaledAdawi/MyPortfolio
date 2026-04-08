import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout"; 
import Home from "./pages/home/Home";
import AboutMe from "./pages/aboutme/Aboutme";
import Projects from "./pages/projects/Projects";
import ContactMe from "./pages/contactme/Contactme";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />, 
        children: [
            {
                index: true,
                element: <Home />, 
            },
            {
                path: "home",
                element: <Home />,
            },
            {
                path: "aboutme",
                element: <AboutMe />, 
            },
            {
                path: "projects",
                element: <Projects />, 
            },
            {
                path: "contactme",
                element: <ContactMe />, 
            },
        ],
    },
]);

export default router;