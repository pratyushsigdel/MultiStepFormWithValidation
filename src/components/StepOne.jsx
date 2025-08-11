import React, { useState } from "react";

const StepOne = ({ formData, setFormData, nextStep }) => {
  const[errors,setErrors] = useState({});
  const validate = () => {
    let newErrors = {};
    if(!formData.firstName.trim()){
      newErrors.firstName = "First Name Is Required";
    }

    if(!formData.lastName.trim()){
      newErrors.lastName = "Last Name Is Required"
    }

    if(!formData.email.trim()){
      newErrors.email = "Email is Required"
    }

    else if (!/\S+@\S+\.\S+/.test(formData.email)){
      newErrors.email = "Invalid Email Format"
    }

    if(!formData.phone.trim()){
      newErrors.phone = "Phone number is required"
    }

    else if (!/^\d{10}$/.test(formData.phone)){
      newErrors.phone = "Phone number must be 10 digits"
    }

    if(!formData.dateOfBirth){
      newErrors.dateOfBirth = "Date of birth is required"
    }

    if(!formData.gender){
      newErrors.gender = "Please select gender"
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  }

  const handleNext = () => {
    if(validate()){
      nextStep();
    }
  }
  
  return (
    <div className="flex flex-col items-center px-4">
      <h1 className="text-center my-8 text-2xl font-semibold text-gray-800">
        Personal Information
      </h1>
      <form className="flex flex-wrap flex-col gap-5">
        <div className="flex gap-5">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              First Name:
            </label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
            {errors.firstName && <span className="text-red-500 text-sm"> {errors.firstName}</span>}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Last Name:</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
            {errors.lastName && <span className="text-red-500 text-sm"> {errors.lastName}</span>}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Email:</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            {errors.email && <span className="text-red-500 text-sm"> {errors.email}</span>}
          </div>
        </div>
        <div className="flex gap-5">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Phone:</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
            {errors.phone && <span className="text-red-500 text-sm"> {errors.phone}</span>}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              Date of Birth:
            </label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) =>
                setFormData({ ...formData, dateOfBirth: e.target.value })
              }
            />
            {errors.dateOfBirth && <span className="text-red-500 text-sm"> {errors.dateOfBirth}</span>}
          </div>
        </div>
        <div className="flex flex-col">
          <span className="mb-1 text-gray-700 font-medium">Gender:</span>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
              />
              Male
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={(e) =>
                  setFormData({ ...formData, gender: e.target.value })
                }
              />
              Female
            </label>
          </div>
           {errors.gender && <span className="text-red-500 text-sm">{errors.gender}</span>}
        </div>
      </form>
      <button
        className="bg-green-300 text-gray-800 px-4 py-2 rounded cursor-pointer mt-4"
        type="button"
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
};

export default StepOne;
