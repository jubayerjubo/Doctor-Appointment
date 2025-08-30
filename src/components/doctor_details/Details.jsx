import React from "react";
import { Link, useLoaderData, useNavigate, useParams } from "react-router";
import { FaRegRegistered } from "react-icons/fa";
import { BsFillExclamationCircleFill } from "react-icons/bs";
import { addBookings, getBookings } from "../../utilities/Utilities";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Details = () => {
  const navigate = useNavigate();
  const data = useLoaderData();
  const { id } = useParams();
  const doctor = data.find((doc) => doc.id === parseInt(id));
  //   console.log(doctor);
  // const newId = parseInt(id);

  const {
    image,
    name,
    education,
    workingAt,
    availability,
    registrationNumber,
    consultationFee,
    status,
  } = doctor;

  const handleBookings = () => {
    addBookings(doctor);
  };

  const showToast = (nameNow) => {
    toast.success(`Appointment for ${nameNow} has been taken successfully...`);
  };
  return (
    <>
      <section className="py-16 px-4 lg:px-0">
        <div className="bg-white container p-6 lg:p-20 mx-auto rounded-xl text-center ">
          <h1 className="text-4xl lg:text-5xl  font-bold ">
            Doctor's Profile Details
          </h1>
          <p className="lg:p-4 py-2 lg:mt-4 lg:py-0 text-gray-500 font-semibold">
            Explore detailed information about the doctor’s education,
            specializations, years of experience, and consultation schedule.
            Whether you are seeking expert medical advice or a second opinion,
            here you can find everything you need to make an informed choice for
            your health and well-being.
          </p>
        </div>

        {/* details */}
        <div className="p-4 lg:p-8  bg-white mt-16 container mx-auto rounded-xl ">
          <div className="flex flex-col lg:flex-row">
            <img
              src={image}
              className="py-2 lg:py-0 w-10/11 mx-auto lg:mx-0 lg:w-2/5 h-2/5 rounded-lg "
            />
            <div className="w-full p-4 lg:px-10">
              <h1 className="text-2xl font-bold">{name}</h1>
              <p className="py-4 font-semibold opacity-70">{education}</p>
              <p className="pb-6 border-b border-gray-400 border-dashed text-gray-500 font-semibold">
                Working at: <br />{" "}
                <span className="font-bold text-black text-xl">
                  {workingAt}
                </span>
              </p>
              <p className="flex items-center gap-2 py-3 font-semibold opacity-70 border-b border-gray-400 border-dashed ">
                <FaRegRegistered />
                {registrationNumber}
              </p>

              <div className="lg:flex  gap-6 py-4">
                <p className="font-semibold">Availability: </p>
                <div className="flex mt-2 lg:mt-0  gap-2">
                  {availability.map((available, index) => (
                    <p
                      key={index}
                      className="px-2 rounded-2xl bg-[#FFF6E6] border text-amber-500 font-semibold border-amber-400"
                    >
                      {available}
                    </p>
                  ))}
                </div>
              </div>

              <h5 className="font-semibold">
                Consultation Fee:{" "}
                <span className="text-[#176AE5]">
                  {consultationFee}{" "}
                  <span className="opacity-60 text-black">(incl. VAT)</span>
                </span>
              </h5>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment */}
      <div className="container mx-auto bg-white mb-16 p-6 lg:p-10 rounded-xl">
        <h2 className="text-3xl font-bold pb-4 border-b border-dashed border-gray-400 text-center">
          Book an Appointment
        </h2>
        <div className="font-semibold  py-4 flex justify-between items-center border-b border-dashed border-gray-400">
          <h2 className="text-lg">Availability</h2>
          <p className=" rounded-2xl px-3 py-1 bg-[#e6f5e9] text-green-600 ">
            Doctor {status} Today
          </p>
        </div>

        <div className="flex items-center lg:w-3/4 gap-2 py-1 px-3 mt-4 mb-4 text-whi bg-[#FFF6E6] text-[#FFA000] rounded-xl">
          <BsFillExclamationCircleFill />
          <p>
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </p>
        </div>

        {/* <Link to="/bookings"> */}
        <button
          onClick={() => {
            const alreadyExists = getBookings();
            const exist = alreadyExists.find(
              (booking) => booking.id === doctor.id
            );
            if (!exist) {
              handleBookings();
              showToast(name);
              navigate("/bookings");
            } else {
              toast.error(`Appointment already taken for ${name}`);
            }
          }}
          className="btn bg-[#176AE5] w-full rounded-4xl text-white mt-2"
        >
          Book Appointment Now
        </button>
        {/* </Link> */}
      </div>
    </>
  );
};

export default Details;
