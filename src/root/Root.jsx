import React from "react";
import Navbar from "../components/home/navbar/Navbar";
import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import Footer from "../components/footer/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  const navigation = useNavigation();
  return (
    <>
      <Navbar></Navbar>
      <ToastContainer />

      {navigation.state === "loading" && (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      )}
      <div className="min-h-[calc(100vh-330px)] ">
        <Outlet></Outlet>
      </div>

      <ScrollRestoration></ScrollRestoration>
      <Footer></Footer>
    </>
  );
};

export default Root;
