import React from "react";

const Feature = () => {
  return (
    <div className="md:h-[25vw] h-[60vw] p-7 w-full flex flex-col justify-center items-center  bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
      <div className="wrapper ">

      <h1 className="md:text-[32px] text-[25px] font-bold text-white text-center ">
        Trusted by Millions, Built for You
      </h1>
      <div className="datas flex justify-center items-center mt-3 md:mt-10 gap-5 md:gap-20 ">

      <div className="card text-center">
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">Total Downloads</p>
        <h1 className=" text-[30px]  md:text-[64px] font-bold text-white">29.7M</h1>
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">21% more than last month</p>
      </div>
      <div className="card text-center">
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">Total Reviews</p>
        <h1 className=" text-[30px]  md:text-[64px] font-bold text-white">900k</h1>
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">46% more than last month</p>
      </div>
      <div className="card text-center">
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">Active Apps</p>
        <h1 className=" text-[30px]  md:text-[64px] font-bold text-white">132+</h1>
        <p className=" text-gray-300 font-light text-[12px] md:text-[16px] ">31 more will Launch</p>
      </div>
      </div>
      </div>
    </div>
  );
};

export default Feature;
