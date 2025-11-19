import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";

const ServiceCard = ({ service }) => {
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-1 p-4">
      <img src={service.image} alt={service.serviceName} className="w-full h-48 object-cover rounded" />
      <h3 className="mt-3 font-semibold">{service.serviceName}</h3>
      <p className="text-sm">{service.category} • {service.providerName}</p>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2"><FaStar className="text-amber-400" /> {service.rating}</div>
        <div className="font-bold">${service.price}</div>
      </div>
      <Link className="mt-3  btn btn-primary" to={`/services/${service.serviceId}`}>View Details</Link>
    </div>
  );
};

export default ServiceCard;
