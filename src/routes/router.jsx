import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Projects from "../pages/Projects/Projects";
import Blog from "../pages/Blog/Blog";
import Media from "../pages/Media/Media/Media";
import Citizenship from "../pages/Citizenship/Citizenship/Citizenship";
import About from "../pages/About/About/About";
import Contact from "../pages/Contact/Contact/Contact";
import Service from "../pages/Service/Service/Service";
export const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children: [
        {
          index: true,
          Component: Home
        },
        {
          path: "projects",
          Component: Projects
        },
        {
          path: "blog",
          Component: Blog
        },
        {
          path: "media",
          Component: Media
        },
        {
          path: "citizenship",
          Component: Citizenship
        },
        {
          path: "about",
          Component: About
        },
        {
          path: "contact",
          Component: Contact
        },
        {
          path: "services",
          Component: Service
        },
        
      ]
    },
    
    {
      
    }
  ]);