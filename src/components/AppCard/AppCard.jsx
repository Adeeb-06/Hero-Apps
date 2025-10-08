import React from "react";
import c1 from "../../assets/demo-app (2).webp";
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
    <div className="h-[300p] w-[320px] bg-white rounded-[5px]">
      <div className="img h-[80%] p-2">
        <img
          src={app.image}
          alt="app"
          className="object-contain rounded-2xl w-full h-full"
        />
      </div>
      <div className="texts pl-4 ">
        <h1 className="titel text-[22px] font-semibold  ">{app.title}</h1>
      </div>
      <div className="stats flex justify-between items-center p-4 ">
        <div className="bg-[#F1F5E8] w-20 h-6 flex items-center justify-center gap-1 rounded-sm text-[20px] text-[#00D390]">
          <Download size={20} />
          <span>{formatNumber(app.downloads)}</span>
        </div>

        <div className="1 bg-[#FFF0E1] w-20 h-6 flex items-center justify-center gap-1 rounded-sm text-[20px] text-[#FF8811]">
          <Star size={20} />
          {app.ratingAvg}
        </div>
      </div>
    </div>
    </Link>
  );
};

export default AppCard;
