import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installed from "../pages/Installed/Installed";

export const router = createBrowserRouter([
    {
        path: "/",
        Component:Root,
        children:[
            {
                index:true,
                Component:Home,
                loader: async()=>{
                    let data = await fetch('apps_data.json')
                    return data.json()
                }
            },
            {
                path:"apps",
                Component:Apps
            },
            {
                path:"installed-apps",
                Component:Installed
            }
        ]
    },
  
])