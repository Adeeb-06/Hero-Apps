import React from "react";
import { Download, Star } from "lucide-react";
import { Link } from "react-router-dom";

const AppCard = ({ app }) => {
  const formatNumber = (num) => {
    if (num >= 1_000_000)
      return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    return num.toString();
  };

  return (
    <Link to={`/apps/${app.id}`}>
    <div className="h-[90v] items w-[80v] md:h-[40vw] sm:h-[55vw] sm:w-[40vw] xl:h-[20vw]  lg:h-[30vw] lg:w-[20vw] md:w-[27vw] bg-white rounded-[5px]">
      <div className="img h-[60%] lg:h-[70%] md:h-[75%] p-10">
        <img
          src={app.image}
          alt="app"
          className="object-contain rounded-2xl w-full h-full"
        />
      </div>
      <div className="texts pl-4 ">
        <h1 className="titel text-[18px] md:text-[22px] font-semibold  ">{app.title}</h1>
      </div>
      <div className="stats flex justify-between items-center p-4 ">
        <div className="bg-[#F1F5E8] md:w-20 w-14 h-6 flex items-center justify-center gap-1 rounded-sm md:text-[20px] text-[15px] text-[#00D390]">
          <Download size={20} />
          <span>{formatNumber(app.downloads)}</span>
        </div>

        <div className="1 bg-[#FFF0E1] md:w-20 w-14 h-6 flex items-center justify-center gap-1 rounded-sm md:text-[20px] text-[15px] text-[#FF8811]">
          <Star size={20} />
          {app.ratingAvg}
        </div>
      </div>
    </div>
    </Link>
  );
};

export default AppCard;
