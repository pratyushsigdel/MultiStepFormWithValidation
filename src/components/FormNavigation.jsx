import React from "react";

const FormNavigation = ({ currentStep }) => {
  const steps = ["Personal Info", "Address Info", "Additional Info", "Review"];

  return (
    <div className="flex justify-center gap-4 my-6">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <div
            key={label}
            className={`flex flex-col items-center ${
              isActive ? "text-blue-600 font-bold" : isCompleted ? "text-green-500" : "text-gray-500"
            }`}
          >
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                isActive
                  ? "border-blue-600 bg-blue-100"
                  : isCompleted
                  ? "border-green-500 bg-green-100"
                  : "border-gray-400"
              }`}
            >
              {stepNumber}
            </div>
            <span className="text-sm mt-1">{label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default FormNavigation;
