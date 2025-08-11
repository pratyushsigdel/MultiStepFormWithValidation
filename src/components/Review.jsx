import React from "react";

const Review = ({ formData, prevStep }) => {
  const handleSubmit = () => {
    alert("Form submitted successfully!");
    console.log("Final Data:", formData);
  };

  return (
    <div className="max-w-lg mx-auto p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Review Your Information</h2>
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Personal Information</h3>
        <p><strong>First Name:</strong> {formData.firstName}</p>
        <p><strong>Last Name:</strong> {formData.lastName}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
        <p><strong>Date of Birth:</strong> {formData.dateOfBirth}</p>
        <p><strong>Gender:</strong> {formData.gender}</p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Address Information</h3>
        <p><strong>Street Address:</strong> {formData.street}</p>
        <p><strong>City:</strong> {formData.city}</p>
        <p><strong>State:</strong> {formData.state}</p>
        <p><strong>Postal Code:</strong> {formData.postalCode}</p>
        <p><strong>Country:</strong> {formData.country}</p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2">Additional Information</h3>
        <p><strong>Preferred Contact Method:</strong> {formData.preferredContactMethod}</p>
        <p><strong>Subscribed to Newsletter:</strong> {formData.subscribe ? "Yes" : "No"}</p>
        <p><strong>Comments:</strong> {formData.comments}</p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded cursor-pointer"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Review;
