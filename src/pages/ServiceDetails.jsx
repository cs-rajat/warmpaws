import React, { useState } from "react";
import { useParams } from "react-router-dom";
import servicesData from "../data/services.json";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { FaCheck } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";

export default function ServiceDetails() {
  const { id } = useParams();
  const service = servicesData.find(s => String(s.serviceId) === id);
  const { user } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [booked, setBooked] = useState(false);

  if (!service) return <div className="text-center mt-20">Service not found</div>;

  const handleBook = (e) => {
    e.preventDefault();
    toast.success("Booking successful!");
    setBooked(true);
    setName("");
    setEmail("");
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Service Info */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <img
            src={service.image}
            alt={service.serviceName}
            className="w-full h-80 object-cover"
          />
          <div className="p-6">
            <h2 className="text-3xl font-bold mb-2">{service.serviceName}</h2>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <p className="mb-1"><span className="font-semibold">Provider:</span> {service.providerName} ({service.providerEmail})</p>
            <p className="mb-1"><span className="font-semibold">Category:</span> {service.category}</p>
            <p className="mb-1 flex items-center gap-1.5"><span className="font-semibold ">Rating:</span> {service.rating} <FaStar className="text-amber-400" /></p>
            <p className="mb-1"><span className="font-semibold">Price:</span> ${service.price}</p>
            <p className="mb-1"><span className="font-semibold">Slots Available:</span> {service.slotsAvailable}</p>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col justify-between">
          <h3 className="text-2xl font-bold mb-4 text-center">Book This Service</h3>
          <form onSubmit={handleBook} className="space-y-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="input input-bordered w-full"
              required
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="input input-bordered w-full"
              required
            />
            <button
              type="submit"
              disabled={booked}
              className={`btn w-full flex items-center justify-center gap-2 ${booked ? "bg-green-500 hover:bg-green-600" : ""}`}
            >
              {booked ? (
                <>
                  <FaCheck /> Booked
                </>
              ) : (
                "Book Now"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
