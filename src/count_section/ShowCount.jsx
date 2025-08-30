import React from "react";
import Success from "../assets/success-doctor.png";
import Patients from "../assets/success-patients.png";
import Reviews from "../assets/success-review.png";
import Staffs from "../assets/success-staffs.png";
import CountUp from "react-countup";
const ShowCount = () => {
  return (
    <div className="grid grid-cols-2 p-4 lg:p-0 lg:mt-12 lg:mb-16 lg:grid-cols-4 gap-6 pb-16">
      <div className="card bg-white px-8">
        <div className="card-body">
          <img className="w-20" src={Success} alt="" />
          <h2 className="text-4xl font-bold py-2">
            <CountUp start={0} end={198} delay={0} duration={10}>
              {({ countUpRef }) => (
                <div>
                  <span ref={countUpRef} />
                </div>
              )}{" "}
            </CountUp>
            <span>+</span>
          </h2>
          <p className="font-semibold text-xl opacity-60">Total Doctors</p>
        </div>
      </div>

      {/* 2nd one */}
      <div className="card bg-white px-8">
        <div className="card-body">
          <img className="w-20" src={Patients} alt="" />
          <h2 className="text-4xl font-bold py-2">
            <CountUp start={0} end={1920} delay={0} duration={10}>
              {({ countUpRef }) => (
                <div>
                  <span ref={countUpRef} />
                </div>
              )}{" "}
            </CountUp>
            <span>+</span>
          </h2>
          <p className="font-semibold text-xl opacity-60">Patients</p>
        </div>
      </div>

      {/* 3rd one */}
      <div className="card bg-white px-8">
        <div className="card-body">
          <img className="w-20" src={Reviews} alt="" />
          <h2 className="text-4xl font-bold py-2">
            <CountUp start={0} end={480} delay={0} duration={10}>
              {({ countUpRef }) => (
                <div>
                  <span ref={countUpRef} />
                </div>
              )}{" "}
            </CountUp>
            <span>+</span>
          </h2>
          <p className="font-semibold text-xl opacity-60">Total Reviews</p>
        </div>
      </div>

      {/* 4th one */}
      <div className="card bg-white px-8">
        <div className="card-body">
          <img className="w-20" src={Staffs} alt="" />
          <h2 className="text-4xl font-bold py-2">
            <CountUp start={0} end={230} delay={0} duration={10}>
              {({ countUpRef }) => (
                <div>
                  <span ref={countUpRef} />
                </div>
              )}{" "}
            </CountUp>
            <span>+</span>
          </h2>
          <p className="font-semibold text-xl opacity-60">Total Staffs</p>
        </div>
      </div>
    </div>
  );
};

export default ShowCount;
