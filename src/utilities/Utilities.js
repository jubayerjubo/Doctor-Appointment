// import { toast } from "react-toastify";

export const getBookings = () => {
  const bookings = localStorage.getItem("bookings");
  if (bookings) return JSON.parse(bookings);
  return [];
};

export const addBookings = (doctor) => {
  const bookingsAll = getBookings();
  //   const exist = bookingsAll.find((book) => book.id === doctor.id);
  //   if (exist) return toast("Appointment already booked!");
  bookingsAll.push(doctor);
  localStorage.setItem("bookings", JSON.stringify(bookingsAll));
};

export const cancelAppointment = (id) => {
  const allBookings = getBookings();
  const remainingBookings = allBookings.filter((booked) => booked.id !== id);
  localStorage.setItem("bookings", JSON.stringify(remainingBookings));
};
