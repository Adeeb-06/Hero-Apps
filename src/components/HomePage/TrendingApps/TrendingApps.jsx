import React from "react";
import AppCard from "../../AppCard/AppCard";
import { Link } from "react-router";

const TrendingApps = ({ apps }) => {
  console.log(apps);

  return (
    <div className="h-full mt-16">
      <div className="wrapper flex justify-center items-center flex-col">
        {/* Headings */}
        <div className="headings text-center">
          <h1 className="text-[42px] font-bold text-center">Trending Apps</h1>
          <p className="text-[#627382] mt-3">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* App Cards */}
        <div className="cards p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
          {apps.slice(0, 8).map((app, index) => (
            <AppCard app={app} key={index} />
          ))}
        </div>
        <Link to="/apps">
 
          <button className="flex items-center gap-2 bg-radial-[at_25%_25%] from-[#632EE3] to-[#9F62F2]   text-white px-4 py-2 rounded-lg transition-all">
            Show All
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
