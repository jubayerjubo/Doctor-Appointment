import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const Blog = ({ blog }) => {
  const { question, answer, addedTime } = blog;
  return (
    <div className="card bg-white mb-6 ">
      <div className="card-body">
        <h2 className="card-title pb-4 border-b border-dashed border-gray-400">
          {question}
        </h2>

        <div className="border-b pb-4 border-dashed border-gray-400">
          <p className="font-semibold text-blue-500">Answer: </p>
          <p className="font-semibold opacity-80">{answer}</p>
        </div>
        <p className="font-semibold opacity-60 flex items-center gap-2">
          <FaCalendarAlt />
          Added: {addedTime}
        </p>
      </div>
    </div>
  );
};

export default Blog;
