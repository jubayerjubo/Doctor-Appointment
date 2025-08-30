import React from "react";
import Banner from "../../assets/banner-img-1.png";
import Doctor from "../../assets/doctor_group.jpg";
const Hero = () => {
  return (
    <div>
      <div className="text-center bg-[#EFEFEF] w-9/10 border-2 border-white rounded-2xl  mx-auto p-2 lg:p-10 mt-16">
        <h1 className="text-2xl lg:text-5xl font-bold">
          Dependable Care, Backed by Trusted <br /> Professionals.
        </h1>
        <p className="w-full lg:w-3/4 mx-auto py-8 text-[#0F0F0F]">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
        <div className="flex gap-4 justify-center items-center">
          <input
            className="bg-white rounded-2xl p-3 px-6 w-2/4"
            type="text"
            placeholder="Search doctor.."
          />
          <button className="btn btn-primary p-6 text-white bg-[#176AE5] border-none rounded-4xl">
            Search
          </button>
        </div>
        <div className="py-10 flex flex-col lg:flex-row justify-center gap-6">
          <img src={Banner} alt="" />
          <img className="lg:w-[30%] rounded-2xl" src={Doctor} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
