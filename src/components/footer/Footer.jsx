import React from "react";
import Logo from "../../assets/logo.png";
import { NavLink } from "react-router";
import icon1 from "../../assets/Group.png";
import icon2 from "../../assets/Vector.png";
import icon3 from "../../assets/Vector (1).png";
import icon4 from "../../assets/Mask group.png";
const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
      <div className="flex justify-center items-center gap-2">
        <img src={Logo} alt="" />
        <a className=" text-2xl font-bold">DocTalk</a>
      </div>
      <div className="border-b-1 w-3/4 mx-auto p-2 font-semibold border-gray-300">
        <nav className="grid  grid-flow-col gap-10 items-center">
          <NavLink
            className={({ isActive }) => (isActive ? "border-b-2 p-1" : "")}
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "border-b-2 " : "")}
            to="/bookings"
          >
            Bookings
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "border-b-2 " : "")}
            to="/blogs"
          >
            Blogs
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "border-b-2 " : "")}
            to="/contact"
          >
            Contact Us
          </NavLink>
        </nav>
      </div>

      <nav>
        <div className="grid grid-flow-col gap-4 items-center">
          <a
            href="https://www.facebook.com/riad.hasan.39142072/"
            target="_main"
          >
            <img src={icon4} alt="" />
          </a>

          <a href="https://www.instagram.com/riadhasan73/?hl=en" target="_main">
            <img src={icon2} alt="" />
          </a>
          <a
            href="https://www.linkedin.com/in/riad-hasan-6b954a2b8/"
            target="_main"
          >
            <img src={icon3} alt="" />
          </a>

          <a
            href="https://www.youtube.com/@ProgrammingHeroCommunity"
            target="_main"
          >
            <img src={icon1} alt="" />
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
