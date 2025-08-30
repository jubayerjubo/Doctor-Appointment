import { createBrowserRouter } from "react-router";
import Root from "../root/Root";
import ErrorPage from "../components/error/ErrorPage";
import Home from "../components/home/Home";
import Bookings from "../components/pages/Bookings";
import Blogs from "../components/pages/Blogs";
import ContactUs from "../components/pages/ContactUs";
import Details from "../components/doctor_details/Details";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        loader: () => fetch("../doctors.json"),
        hydrateFallbackElement: (
          <div className="flex justify-center">
            {" "}
            <span className="loading loading-bars  loading-xl text-center"></span>
          </div>
        ),
        Component: Home,
      },
      {
        path: "/bookings",
        Component: Bookings,
      },
      {
        path: "/blogs",
        hydrateFallbackElement: (
          <div className="flex justify-center">
            {" "}
            <span className="loading loading-bars  loading-xl text-center"></span>
          </div>
        ),
        loader: () => fetch("../blogsQuestions.json"),
        Component: Blogs,
      },
      {
        path: "/contact",
        Component: ContactUs,
      },
      {
        path: "/details/:id",
        hydrateFallbackElement: (
          <div className="flex justify-center">
            {" "}
            <span className="loading loading-bars  loading-xl text-center"></span>
          </div>
        ),
        loader: () => fetch("../doctors.json"),
        Component: Details,
      },
    ],
  },
]);
