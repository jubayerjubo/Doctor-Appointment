import React from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
const SingleBooking = ({ doctor, handleCancel }) => {
  const { name, education, id, consultationFee } = doctor;

  const notifyToast = (name) =>
    toast.warning(`Appointment Canceled for ${name}`);
  return (
    <section className="mb-10 bg-white p-8 rounded-2xl">
      <div className="flex justify-between items-center border-b  border-dashed pb-4 ">
        <div>
          <h2 className="font-bold text-lg">{name}</h2>
          <p className="py-2 text-gray-600 font-semibold">{education}</p>
        </div>
        <div>
          <h3 className="font-semibold text-[#176AE5]">
            <span className="px-1">BDT: </span>
            {consultationFee}{" "}
            <span className="text-black font-semibold opacity-60">
              (incl. VAT)
            </span>
          </h3>
        </div>
      </div>

      <button
        onClick={() => {
          handleCancel(id);
          notifyToast(name);
        }}
        className="btn  mt-6 w-full rounded-4xl text-lg font-semibold bg-white border-red-500 shadow-md shadow-red-100 text-[#FF0000] hover:bg-red-400 hover:text-white"
      >
        Cancel Appointment
      </button>
    </section>
  );
};

export default SingleBooking;
