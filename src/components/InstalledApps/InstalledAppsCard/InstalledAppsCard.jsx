import React from "react";
import { Download, Star } from "lucide-react";
import { AppContent } from "../../../context/AppContext/AppContext";
import { toast } from "react-toastify";


const InstalledAppsCard = ({app ,setInstalledApps}) => {


    const formatNumber = (num) => {
    if (num >= 1_000_000)
      return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    return num.toString();
  };
  
 const handleUninstall = (data) => {

    setInstalledApps((prev)=>{
      const updated = prev.filter((app) => app.id !== data.id)
      localStorage.setItem("installedApps", JSON.stringify(updated));
      return updated;
    })
    toast.success(`${data.title} uninstalled`)
      
    }
  return (
    <div className="w-full flex items-center  bg-white rounded-[5px] p-4 h-[100%] lg:h-[8vw] ">
      <div className="imgcontainer w-[20%] lg:w-[9%] h-full">
        <img src={app.image} alt="" className="w h-full object-contain rounded-2xl" />
      </div>
    <div className="wrapper w-[70%] md:w-[100%] flex lg:flex-row md:pl-0 pl-5 flex-col items- justify-between gap-5 ">
        <div className="infos">
          <div className="text">
            <h1 className="titel text-[22px] font-semibold  ">
              {" "}
              {app.title}
            </h1>
          </div>
          <div className="details flex gap-4">
            <div className="w- h-6 flex items-center  gap-1 rounded-sm  text-15px lg:text-[20px] text-[#00D390]">
              <Download size={20} />
              <span>{formatNumber(app.downloads)}</span>
            </div>
            <div className="w- h-6 flex items-center  gap-1 rounded-sm  text-15px lg:text-[20px] text-[#FF8811]">
              <Star size={20} />
              <span>{app.ratingAvg}</span>
            </div>
            <p className=" text-[12px] lg:text-[17px] font-light ">{app.size} MB</p>
          </div>
        </div>
        <button onClick={()=> handleUninstall(app)} className="btn lg:w-[10%] px-7  text-xl bg-[#00D390] text-white">
          Uninstall
        </button>
      </div>
    </div>
  );
}


export default InstalledAppsCard;
