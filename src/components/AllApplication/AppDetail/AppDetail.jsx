import React, { useContext, useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import down from "../../../assets/icon-downloads.png";
import star from "../../../assets/icon-ratings.png";
import rev from "../../../assets/icon-review.png";
import RatingChart from "./RatingChart/RatingChart";
import { AppContent } from "../../../context/AppContext/AppContext";
import { toast } from "react-toastify";
const AppDetail = () => {
  const { id } = useParams();
  const { installedApps, setInstalledApps } = useContext(AppContent);
  const [isInstalled, setIsInstalled] = useState(false);
  const [appDetails, setAppDetails] = useState({});

  const data = useLoaderData();

  useEffect(() => {
    const app = data.find((app) => app.id == id);
    setAppDetails(app);
    if (appDetails.id) {
      const alreadyInstalled = installedApps.some(
        (a) => a.id === appDetails.id
      );
      setIsInstalled(alreadyInstalled);
    }
  }, [data, appDetails, installedApps]);

  function formatNumber(num) {
    if (num >= 1_000_000) {
      return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    } else if (num >= 1_000) {
      return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    } else {
      return num;
    }
  }

  const handleInstall = (data) => {
    const allreadyInstalled = installedApps?.some(
      (app) => app.id === appDetails.id
    );
    if (!allreadyInstalled) {
      setInstalledApps((prev) => [...prev, data]);
      toast.success(`${data.title} installed!`);
      setIsInstalled(true);
    }
  };
  console.log(installedApps);

  // if(!appDetails) return <div>Loading...</div>

  return (
    <>
      <div className="md:px-12 px-4 ">
        <div className="top h-[full] py-5 w-full flex flex-col lg:flex-row justify-start ">
          <div className="img-container pl- w-[30%]">
            <img
              src={appDetails.image}
              alt="app"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="text w-[100%] md:pl-6 flex flex-col justify-between">
            <div className="details   ">
              <h1 className="titel text-[32px] font-bold  ">
                {appDetails.title}
              </h1>
              <p className="desc text-[#627382] mt-1">
                Developed By{" "}
                <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                  {appDetails.companyName}
                </span>{" "}
              </p>
            </div>
            <hr className="mt-7 mb-7 border-gray-300 w-full" />

            <div className="stats flex gap-6 md:gap-16 ">
              <div className="card">
                <div className="icon flex  gap- flex-col">
                  <img height={30} width={35} src={down} alt="downloads" />
                  <h3 className="text-[14px] pt-1 text-[#627382] ">
                    Downloads
                  </h3>
                  <h1 className=" text-[30px] font-bold ">
                    {formatNumber(appDetails.downloads)}
                  </h1>
                </div>
              </div>
              <div className="card">
                <div className="icon flex  gap- flex-col">
                  <img height={30} width={35} src={star} alt="downloads" />
                  <h3 className="text-[14px] pt-1 text-[#627382] ">
                    Average Rating
                  </h3>
                  <h1 className=" text-[30px] font-bold ">4.8</h1>
                </div>
              </div>
              <div className="card">
                <div className="icon flex  gap- flex-col">
                  <img height={30} width={35} src={rev} alt="downloads" />
                  <h3 className="text-[14px] pt-1 text-[#627382] ">
                    Total Reviews
                  </h3>
                  <h1 className=" text-[30px] font-bold ">
                    {formatNumber(appDetails.reviews)}
                  </h1>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleInstall(appDetails)}
              disabled={isInstalled}
              className={`btn md:w-[45%] lg:w-[25%] px-5 mt-7 text-xl bg-[#00D390] text-white  ${
                isInstalled ? "bg-gray-400" : ""
              }`}
            >
              {isInstalled
                ? "Installed"
                : `Install Now (${appDetails.size} mb)`}
            </button>
          </div>
        </div>
        <hr className="mt-7 mb-7 border-gray-400 w-full" />
        {appDetails?.ratings && (
          <div className="w-full ">
            <h1 className=" text-[22px] font-bold">Ratings</h1>
            <RatingChart data={appDetails.ratings} />
          </div>
        )}
        <hr className="mt-7 mb-7 border-gray-400 w-full" />
        <div className="desc">
          <h1 className="titel text-[22px] font-bold  ">Description</h1>
          <p className="text-[#627382] mt-1">{appDetails.description}</p>
        </div>
      </div>
    </>
  );
};

export default AppDetail;
