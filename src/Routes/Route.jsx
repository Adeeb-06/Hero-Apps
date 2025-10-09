
import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installed from "../pages/Installed/Installed";
import Error from "../pages/Error/Error";
import AppDetail from "../components/AllApplication/AppDetail/AppDetail";
import AppError from "../pages/AppError/AppError";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "apps",
        element: <Apps />,
        loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "apps/:id",
        element: <AppDetail />,
        loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
        errorElement: <AppError />,
      },
      {
        path: "installed-apps",
        element: <Installed />,
        loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
        
      },
    ],
  },
]);
