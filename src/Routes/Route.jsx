import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installed from "../pages/Installed/Installed";
import Error from "../pages/Error/Error";
import AppDetail from "../components/AllApplication/AppDetail/AppDetail";

export async function loader() {
  const res = await fetch("/apps_data.json");
  if (!res.ok) throw new Error("Failed to load data");
  return res.json();
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,

    children: [
      {
        index: true,
        Component: Home,
        loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "apps",
        Component: Apps,
         loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "apps/:id",
        Component: AppDetail,
         loader: async () => {
          const res = await fetch("/apps_data.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "installed-apps",
        Component: Installed,
      },
    ],
  },
  {
    path: "*",
    element: <Error />,
  },
]);
