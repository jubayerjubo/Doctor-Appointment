import React from "react";
import Hero from "../header/Hero";
import Container from "../doctors_container/Container";
import { useLoaderData } from "react-router";
import ShowCount from "../../count_section/ShowCount";

const Home = () => {
  const data = useLoaderData();

  return (
    <div>
      <Hero></Hero>
      <Container data={data}></Container>
      <div className="container mx-auto text-center p-4  lg:pt-16">
        <h2 className="text-4xl font-bold py-2">
          We Provide Best Medical Services
        </h2>
        <p>
          Access high-quality healthcare with ease. From expert consultations to
          personalized treatment plans{" "}
        </p>
      </div>
      <div className="container mx-auto ">
        <ShowCount></ShowCount>
      </div>
    </div>
  );
};

export default Home;
