import React from "react";
import playstore from '../../../assets/playstore.png'
import appstore from '../../../assets/app-store.png'
import hero from '../../../assets/hero.png'
import Feature from "../Feature/Feature";


const Hero = () => {
  return (
    <>
    <div className="h-full max-w-7xl mx-auto pt-14  ">
      <div className="top h-1/2  flex justify-center items-center flex-col ">
        <div className="texts  text-center ">
          <div className="heading text-[72px] font-bold  leading-[1.2] ">
            <h1>We Build</h1>
            <h1>
              {" "}
              <span className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-extrabold ">
                Productive
              </span>{" "}
              Apps
            </h1>
          </div>
          <div className="desc text-center max-w-[60%] mx-auto mt-5 ">
            <p className="text-center font-light  text-[#627382] ">
              At HERO.IO, we craft innovative apps designed to make everyday
              life simpler, smarter, and more exciting.Our goal is to turn your
              ideas into digital experiences that truly make an impact.
            </p>
          </div>
        </div>
        <div className="btns flex justify-center items-center mt-10 gap-5 ">
          <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg ">
            <img height={30} width={30} src={playstore} alt="playstore" />
            Google Play
          </button>
          <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg ">
            <img height={30} width={30} src={appstore} alt="playstore" />
            App Store
          </button>
        </div>
      </div>
      <div className="bottom mt-7  flex justify-center items-center ">
      <img  src={hero} alt="hero" className="object-contain p- w-[70%] h-full" />
      </div>
      
    </div>
    <Feature/>
    </>
  );
};

export default Hero;
