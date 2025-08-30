import { useEffect, useState } from "react";
import Card from "./Card";

const Container = ({ data }) => {
  const [displayDoctor, setDisplayDoctor] = useState([]);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (showAll) {
      setDisplayDoctor(data);
    } else {
      setDisplayDoctor(data.slice(0, 6));
    }
  }, [data, showAll]);
  return (
    <>
      <div>
        <div className="text-center mt-20 py-6">
          <h1 className="text-5xl">Our Best Doctors</h1>
          <p className="w-5/6 lg:w-2/4 mx-auto py-6 text-gray-500">
            We’ve handpicked top-rated, compassionate doctors committed to your
            health. From general practitioners to specialized experts, find the
            right care for your needs — all accessible with just a few clicks.
          </p>
        </div>

        {/* single card loop */}
        <div className="container mx-auto p-4  grid lg:grid-cols-3 gap-4 py-8">
          {displayDoctor.map((doctor) => (
            <Card key={doctor.id} doctor={doctor}></Card>
          ))}
        </div>
      </div>
      {!showAll && (
        <div className="container mx-auto pb-6 text-center ">
          <button
            onClick={() => setShowAll(true)}
            className="btn btn-primary rounded-4xl px-8 text-white bg-[#176AE5] border-none shadow-none"
          >
            View All Doctors
          </button>
        </div>
      )}
    </>
  );
};

export default Container;
