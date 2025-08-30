import React from "react";
import Logo from "../../../assets/logo.png";
import { NavLink } from "react-router";
const Navbar = () => {
  return (
    <div className="container mx-auto">
      <div className="navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "border-b-2 p-1" : ""
                  }
                  to="/"
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "border-b-2 p-1" : ""
                  }
                  to="/bookings"
                >
                  Bookings
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "border-b-2 p-1" : ""
                  }
                  to="/blogs"
                >
                  Blogs
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "border-b-2 p-1" : ""
                  }
                  to="/contact"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="flex justify-center items-center gap-2">
            <img className="w-6 lg:w-auto" src={Logo} alt="" />
            <a className="text-xl lg:text-2xl font-bold">DocTalk</a>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex font-semibold">
          <ul className="flex gap-8 px-1">
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b-2 p-1" : "")}
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b-2 p-1" : "")}
                to="/bookings"
              >
                My-Bookings
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b-2 p-1" : "")}
                to="/blogs"
              >
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b-2 p-1" : "")}
                to="/contact"
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end ">
          <button className="btn btn-primary text-white bg-[#176AE5] border-none rounded-4xl">
            Emergency
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
