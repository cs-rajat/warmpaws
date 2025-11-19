import React from "react";
import ServiceCard from "../components/ServiceCard";
import servicesData from "../data/services.json";

export default function Services() {
  return (
    <div className="max-w-11/12 mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold">All Services</h1>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4">
        {servicesData.map(s => <ServiceCard key={s.serviceId} service={s} />)}
      </div>
    </div>
  );
}
