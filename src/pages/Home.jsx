import React, { useEffect } from "react";
import HeroSlider from "../components/HeroSlider";
import ServiceCard from "../components/ServiceCard";
import servicesData from "../data/services.json";
import Expert from "../components/Expert";
import AOS from "aos";
import "aos/dist/aos.css";
import "animate.css";


export default function Home() {
  const popular = servicesData;

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);



  return (
    <div className="container mx-auto px-4 ">
      <HeroSlider />

      <div className="max-w-11/12 mx-auto">
        <section className="mt-15" data-aos="fade-up">
          <h2 className="text-2xl font-bold text-center my-10 animate__animated animate__fadeInDown">
            Popular Winter Care Services
          </h2>

          <div
            className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4"
            data-aos="zoom-in-up"
          >
            {popular.map((s) => (
              <ServiceCard key={s.serviceId} service={s} />
            ))}
          </div>
        </section>

        <section className="mt-16" data-aos="fade-up">
          <h2 className="text-2xl font-bold text-center animate__animated animate__fadeInUp">
            Winter Care Tips for Pets
          </h2>
          <ul className="mt-4 list-disc ml-6 text-gray-700 leading-relaxed">
            <li>Keep outdoor time short during extreme cold.</li>
            <li>Use paw balm to protect from salt and ice.</li>
            <li>Provide warm bedding; avoid direct heaters.</li>
            <li>Keep pets hydrated — dry air can cause dehydration.</li>
          </ul>
        </section>

        <div data-aos="fade-up">
          <Expert />
        </div>

        <section className="my-12" data-aos="fade-up">
          <h2 className="text-2xl font-bold text-center animate__animated animate__fadeInDown">
            Winter Safety Checklist
          </h2>
          <p className="mt-3 text-center text-gray-700">
            Ensure you have all essentials: <br />
            <span className="font-medium">
              Insulated collar, Paw care kit, Hydration bowl, Warm resting area.
            </span>
          </p>
        </section>
      </div>
    </div>
  );
}
