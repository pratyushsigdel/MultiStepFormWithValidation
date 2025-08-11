import React, {useState}from "react";


const StepThree = ({formData, setFormData,prevStep,nextStep}) => {
  const [errors,setErrors] = useState({});
  const validate = () => {
    let newErrors = {};
    if(!formData.preferredContactMethod){
      newErrors.preferredContactMethod = "Please select one desired method"
    }
    if(!formData.comments.trim()){
      newErrors.comments = "Please Add Some Comment"
    }

    else if(formData.comments.length <=3){
      newErrors.comments = "Comment Should be more than 3 characters"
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
        Additional Information
      </h1>
      <form className="flex flex-wrap flex-col gap-5 w-half">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              Preferred Contact Method:
            </label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.preferredContactMethod}
              onChange={(e) =>
                setFormData({ ...formData, preferredContactMethod: e.target.value})
              }
            >
              <option value="">Select method</option>
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="SMS">SMS</option>
            </select>
            {errors.preferredContactMethod && <span className="text-red-500 text-sm" >{errors.preferredContactMethod}</span>}
          </div>

          <div className="flex items-center content-center gap-2">
            <label>
              Subscribe to Newsletter
            </label>
            <input
              type="checkbox"
              checked={formData.subscribe}
              onChange={(e) =>
                setFormData({ ...formData, subscribe: e.target.checked })
              }
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-700 font-medium">
              Additional Comments:
            </label>
            <textarea
              className="border border-gray-300 rounded-lg px-3 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.comments}
              onChange={(e) =>
                setFormData({ ...formData, comments: e.target.value })
              }
            />
            {errors.comments && <span className="text-red-500 text-sm">{errors.comments}</span>}
          </div>
        </div>
      </form>
      <div className="flex gap-5 my-2"> 
      <button className="bg-gray-300 text-gray-800 px-4 py-2 rounded cursor-pointer" type="button" onClick={prevStep}>
        Back
      </button>
      <button className="bg-green-300 text-gray-800 px-4 py-2 rounded cursor-pointer" type="button" onClick={handleNext}>
        Next
      </button>
      </div>
    </div>
  );
};

export default StepThree;
