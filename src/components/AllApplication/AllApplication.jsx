import React from "react";
import AppCard from "../AppCard/AppCard";

const AllApplication = ({apps}) => {
  return (
    <div className="h-full mt-16">
      <div className="wrapper ">
        <div className="headings text-center">
          <h1 className="text-[42px] font-bold text-center">
            Our All Applications
          </h1>
          <p className="text-[#627382] mt-3">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
        <div className="det flex justify-between px-16 py-2 mt-10 ">
          <div className="app-found">
            <h2 className="text-xl font-semibold  ">(132) Apps Found</h2>
          </div>
          <div className="search">
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" required placeholder="Search Apps" />
            </label>
          </div>
        </div>

        <div className="cards px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt">

          {apps.map((app, index) => (
            <AppCard app={app} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllApplication;
