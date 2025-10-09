import React, {  useEffect, useState } from "react";
import InstalledAppsCard from "./InstalledAppsCard/InstalledAppsCard";
import { AppContent } from "../../context/AppContext/AppContext";

const InstalledApps = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [selectedOption , setSelectedOption] = useState("");

  useEffect(() => {
    const apps = JSON.parse(localStorage.getItem("installedApps"));
    setInstalledApps(apps);
  }, []);


  const handleSort = (e) => {
    setSelectedOption(e.target.value);
    if (e.target.value === "1") {
      setInstalledApps(installedApps.sort((a, b) => a.downloads - b.downloads));
    } else if (e.target.value === "2") {
      setInstalledApps(installedApps.sort((a, b) => b.downloads - a.downloads));
    }
  };

  return (
    <div className="p-12 px-4  md:px-16">
      <div className="headings text-center">
        <h1 className="text-[38px] font-bold text-center">
          Your Installed Apps
        </h1>
        <p className="text-[#627382] mt-3">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="det flex justify-between py-2 mt-10 ">
        <div className="app-found">
          <h2 className="text-xl font-semibold  ">
            {installedApps.length} App Found
          </h2>
        </div>
        <div className="search">
          <select className="border px-3 " value={selectedOption} onChange={handleSort} name="sort" id="sort">
            <option value="sort">Sort By Download Count</option>
            <option value="1">Low to High </option>
            <option value="2">High to Low</option>
          </select>
        </div>
      </div>
      <div className="cards flex flex-col gap-5">
        {installedApps.length > 0 ? (
          installedApps.map((app) => (
            <InstalledAppsCard
              key={app.id}
              setInstalledApps={setInstalledApps}
              app={app}
            />
          ))
        ) : (
          <div className="flex w-full justify-center mx-auto items-center h-64">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4 tracking-wider">
              NO INSTALLED APPS FOUND
            </h1>
          </div>
        )}
   
        
      </div>
    </div>
  );
};

export default InstalledApps;
