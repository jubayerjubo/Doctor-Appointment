import React from "react";
import Navbar from "../home/navbar/Navbar";
import { Link } from "react-router";
import { FaRegRegistered } from "react-icons/fa";

const ErrorPage = () => {
  const path = window.location.pathname;
  const regNo = path.split("/").pop();
  return (
    <div className="min-h-screen">
      <Navbar></Navbar>

      <div className="py-16 min-h-[calc(100vh-320px)] p-4 lg:p-0 lg:mt-8">
        <div className="container mx-auto bg-white p-24 rounded-2xl  space-y-4 text-center">
          <h2 className="text-4xl font-bold">No Doctor Found!!</h2>
          <p className="font-semibold opacity-60">
            No doctor found with this registration No-
          </p>
          <p className="text-2xl flex justify-center items-center gap-2 opacity-90">
            <FaRegRegistered /> {regNo}
          </p>

          <Link to="/">
            <button className="btn text-white rounded-4xl bg-[#176AE5] border-none hover:bg-amber-500 hover:text-white">
              View All Doctors
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
