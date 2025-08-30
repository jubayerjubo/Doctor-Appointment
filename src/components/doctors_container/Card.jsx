import React from "react";
import { FaRegRegistered } from "react-icons/fa";
import { Link } from "react-router";

const Card = ({ doctor }) => {
  const { image, status, experience, id, registrationNumber, name, education } =
    doctor;
  return (
    <div className="card bg-base-100 p-6   shadow-sm">
      <figure className="">
        <img
          className="h-70 rounded-xl w-auto   object-cover"
          src={image}
          alt="Shoes"
        />
      </figure>

      <div className="card-actions justify-start mt-2 gap-8">
        <div className="badge badge-outline bg-[#e6f5e9] border-none text-green-600 p-3">
          {status}
        </div>
        <div className="badge badge-outline bg-[#e7f0fc] text-[#176AE5] border-none p-3">
          {experience} experience
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <h2 className="card-title text-2xl">{name}</h2>
        <p className="font-semibold text-gray-500 pb-2 border-b-2 border-dashed border-gray-300">
          {education}
        </p>

        <h4 className="font-semibold flex items-center gap-2 text-gray-700">
          <FaRegRegistered />
          {registrationNumber}
        </h4>

        <Link to={`/details/${id}`}>
          <div className="card-actions justify-center py-4">
            <button className="btn btn-primary bg-white text-[#176AE5]  shadow-none border-[#176AE5] hover:bg-blue-400 font-bold text-lg hover:text-white w-6/7 rounded-2xl ">
              View Details
            </button>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Card;
