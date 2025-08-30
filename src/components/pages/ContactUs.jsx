import React from "react";
import Error from "../../assets/6325257.jpg";
import { Link } from "react-router";
const ContactUs = () => {
  return (
    <>
      <section className="container mx-auto border-2  border-white lg:w-2/4 p-6 mt-6 mb-6 rounded-2xl">
        <div className="container mx-auto py-10">
          <img className="w-120 h-96 mx-auto rounded-xl" src={Error} alt="" />
          <h2 className="text-4xl text-center pt-6 font-bold text-red-500">
            404 page not found !
          </h2>
        </div>
        <Link to="/">
          <div className="flex justify-center">
            <button className="btn  text-white bg-[#176AE5] border-none rounded-4xl">
              Back to Home
            </button>
          </div>
        </Link>
      </section>
    </>
  );
};

export default ContactUs;
