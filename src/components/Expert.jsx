import React from 'react';

const Expert = () => {
    return (
        <section className="mt-16">
  <h2 className="text-3xl font-bold text-center text-primary mb-10">
    Meet Our Expert Vets 🩺
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-1">
      <figure className="px-6 pt-6">
        <img
          src="https://i.postimg.cc/DyfJhwDk/veterinarian-check-ing-puppy-s-health.jpg"
          alt="Dr. Sarah Johnson"
          className="rounded-xl h-64 w-full object-cover"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h3 className="card-title text-primary">Dr. Sarah Johnson</h3>
        <p className="text-gray-600">Senior Veterinary Surgeon</p>
        <p className="text-sm mt-2">
          Over 10 years of experience in animal surgery, diagnostics, and pet care excellence.
        </p>
        <div className="card-actions mt-4">
          <button className="btn btn-outline btn-primary">Book Appointment</button>
        </div>
      </div>
    </div>

   
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-1">
      <figure className="px-6 pt-6">
        <img
          src="https://i.postimg.cc/g2WYpSr8/istockphoto-1162639281-612x612.jpg"
          alt="Dr. Michael Brown"
          className="rounded-xl h-64 w-full object-cover"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h3 className="card-title text-primary">Dr. Michael Brown</h3>
        <p className="text-gray-600">Pet Nutrition Specialist</p>
        <p className="text-sm mt-2">
          Expert in designing personalized diet plans that help pets stay active and healthy.
        </p>
        <div className="card-actions mt-4">
          <button className="btn btn-outline btn-primary">Book Appointment</button>
        </div>
      </div>
    </div>

    
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-1">
      <figure className="px-6 pt-6">
        <img
          src="https://i.postimg.cc/q74WbWqx/istockphoto-1995860815-612x612.jpg"
          alt="Dr. Emily Carter"
          className="rounded-xl h-64 w-full object-cover"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h3 className="card-title text-primary">Dr. Emily Carter</h3>
        <p className="text-gray-600">Pet Grooming Expert</p>
        <p className="text-sm mt-2">
          Specializes in gentle grooming that keeps pets comfortable, stylish, and happy.
        </p>
        <div className="card-actions mt-4">
          <button className="btn btn-outline btn-primary">Book Appointment</button>
        </div>
      </div>
    </div>
  </div>
</section>

    );
};

export default Expert;