import React, { lazy, Suspense, useState, useEffect } from "react";

const AppCard = lazy(() => import("../AppCard/AppCard"));

const AllApplication = ({ apps }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(apps);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      const filtered =
        apps.filter((app) =>
          app?.title?.toLowerCase().includes(searchTerm.toLowerCase())
        ) || [];
      setFilteredData(filtered);
      setLoading(false);
    }, 100);

    return () => clearTimeout(timeout);
  }, [searchTerm, apps]);

  return (
    <div className="h-full mt-16">
      <div className="wrapper">
        <div className="headings text-center md:p-0 p-3">
          <h1 className="md:text-[42px] text-[30px]  font-bold text-center">
            Our All Applications
          </h1>
          <p className="text-[#627382] mt-3">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>

        <div className="det flex justify-between px-16 py-2 mt-10">
          <div className="app-found">
            <h2 className="text-xl font-semibold">
              ({filteredData.length}) Apps Found
            </h2>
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
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                type="search"
                required
                placeholder="Search Apps"
              />
            </label>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center mx-auto items-center h-64">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="cards md:px-16 px-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt">
            {filteredData.length > 0 ? (
              filteredData.map((app, index) => (
                <AppCard app={app} key={index} />
              ))
            ) : (
              <div className="flex w-full justify-center mx-auto items-center h-64">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4 tracking-wider">
                  APP NOT FOUND
                </h1>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApplication;
