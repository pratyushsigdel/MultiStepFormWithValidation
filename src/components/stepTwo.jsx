import React, { useState } from "react";

const StepTwo = ({ formData, setFormData, prevStep, nextStep }) => {
  const [errors, setErrors] = useState({});
  const validate = () => {
    let newErrors = {};
    if (!formData.streetAddress.trim()) {
      newErrors.streetAddress = "Street Address is Required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Enter Your City Name";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State Name is Required";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal Code is Required";
    } else if (!/^\d{5}$/.test(formData.postalCode)) {
      newErrors.postalCode = "Postal Code should be Five Digits";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country Name is Required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      nextStep();
    }
  };

  return (
    <div className="flex flex-col items-center px-4">
      <h1 className="text-center my-8 text-2xl font-semibold text-gray-800">
        Address Information
      </h1>
      <form className="flex flex-wrap flex-col gap-5">
        <div className="flex gap-5">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              Street Address:
            </label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.streetAddress}
              onChange={(e) =>
                setFormData({ ...formData, streetAddress: e.target.value })
              }
            />
            {errors.streetAddress && (
              <span className="text-red-500 text-sm">
                {errors.streetAddress}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">City:</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
            />
            {errors.city && (
              <span className="text-red-500 text-sm">{errors.city}</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">state:</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              value={formData.state}
              onChange={(e) =>
                setFormData({ ...formData, state: e.target.value })
              }
            />
            {errors.state && (
              <span className="text-red-500 text-sm">{errors.state}</span>
            )}
          </div>
        </div>
        <div className="flex gap-5">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              Postal Code:
            </label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="tel"
              value={formData.postalCode}
              onChange={(e) =>
                setFormData({ ...formData, postalCode: e.target.value })
              }
            />
            {errors.postalCode && (
              <span className="text-red-500 text-sm">{errors.postalCode}</span>
            )}
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">Country</label>
            <input
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
            />
            {errors.country && (
              <span className="text-red-500 text-sm">{errors.country}</span>
            )}
          </div>
        </div>
      </form>
      <div className="flex gap-5 my-2">
        <button
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded cursor-pointer"
          type="button"
          onClick={prevStep}
        >
          Back
        </button>
        <button
          className="bg-green-300 text-gray-800 px-4 py-2 rounded cursor-pointer"
          type="button"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StepTwo;
