import React from "react";
import c1 from "../../../assets/demo-app (4).webp";
import { Download, Star } from "lucide-react";
import { AppContent } from "../../../context/AppContext/AppContext";


const InstalledAppsCard = ({app ,setInstalledApps}) => {
  
 const handleUninstall = (data) => {

    setInstalledApps((prev)=>{
      const updated = prev.filter((app) => app.id !== data.id)
      localStorage.setItem("installedApps", JSON.stringify(updated));
      return updated;
    })
    
      
    }
  return (
    <div className="w-full flex  bg-white rounded-[5px] p-4 h-[8vw] ">
      <div className="imgcontainer w-[9%] h-full">
        <img src={c1} alt="" className="w h-full object-contain rounded-2xl" />
      </div>
      <div className="wrapper w-[90%] flex items-center justify-between gap-5 ">
        <div className="infos">
          <div className="text">
            <h1 className="titel text-[22px] font-semibold  ">
              {" "}
              {app.title}
            </h1>
          </div>
          <div className="details flex gap-4">
            <div className="w- h-6 flex items-center  gap-1 rounded-sm text-[20px] text-[#00D390]">
              <Download size={20} />
              <span>{app.downloads}</span>
            </div>
            <div className="w- h-6 flex items-center  gap-1 rounded-sm text-[20px] text-[#FF8811]">
              <Star size={20} />
              <span>4</span>
            </div>
            <p className="text-[17px] font-light ">250MB</p>
          </div>
        </div>
        <button onClick={()=> handleUninstall(app)} className="btn w-[10%] px-7  text-xl bg-[#00D390] text-white">
          Uninstall
        </button>
      </div>
    </div>
  );
}


export default InstalledAppsCard;
