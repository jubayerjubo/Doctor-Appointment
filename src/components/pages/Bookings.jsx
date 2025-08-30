import React, { createContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { cancelAppointment, getBookings } from "../../utilities/Utilities";
import SingleBooking from "./SingleBooking";
import Rechart from "../../rechart/Rechart";

export const doctorContext = createContext("");
const Bookings = () => {
  const [displayDoctor, setDisplayDoctor] = useState([]);

  // const { name, image } = displayDoctor;
  useEffect(() => {
    const savedInLocalStorage = getBookings();
    setDisplayDoctor(savedInLocalStorage);
  }, []);

  // remove when cancel appointment
  const handleCancel = (id) => {
    cancelAppointment(id);
    setDisplayDoctor(getBookings());
  };

  // if (displayDoctor < 1) return;
  return (
    <>
      {displayDoctor.length === 0 ? (
        <div className="default text-center py-16 space-y-8">
          <h1 className="text-5xl font-bold ">
            You Have not Booked any Appointment yet
          </h1>
          <p className="font-semibold text-gray-500">
            Our playform connects you with verified experienced doctors across
            various specialities - all at your convenience.
          </p>
          <Link to="/">
            <button className="btn btn-primary text-white rounded-4xl px-6 bg-blue-500 hover:bg-amber-500 hover:text-black  border-none">
              Book an Appointment
            </button>
          </Link>
        </div>
      ) : (
        <>
          {" "}
          {/* Rechart part */}
          <div>
            <doctorContext.Provider value={displayDoctor}>
              <Rechart></Rechart>
            </doctorContext.Provider>
          </div>
          {/* appointed */}
          <div className="mb-16 container mx-auto rounded-2xl">
            <div className="text-center py-10">
              <h2 className="text-4xl font-bold">My Today Appointments</h2>
              <p className="py-4 text-gray-600 font-semibold">
                Our platform connects you with verified, experienced doctors
                across various specialties — all at your convenience.
              </p>
            </div>
            <div className="p-2 lg:p-0">
              {displayDoctor.map((doctor) => (
                <SingleBooking
                  key={doctor.id}
                  handleCancel={handleCancel}
                  doctor={doctor}
                ></SingleBooking>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Bookings;
