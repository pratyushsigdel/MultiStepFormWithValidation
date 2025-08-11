import { useState } from "react";
import FormData from "./formData";
import StepOne from "./components/StepOne";
import StepTwo from "./components/stepTwo";
import StepThree from "./components/stepThree";
import FormNavigation from "./components/FormNavigation";
import Review from "./components/Review";

 function App() {
  const [formData, setFormData] = useState(FormData);
  const [currentStep, setCurrentStep] = useState(1);
  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  return (
    <div className="p-6">
      <FormNavigation currentStep={currentStep} />
      {currentStep === 1 && (
        <StepOne
          formData={formData}
          setFormData={setFormData}
          nextStep={nextStep}
        />
      )}
      {currentStep === 2 && (
        <StepTwo
          formData={formData}
          setFormData={setFormData}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {currentStep === 3 && (
        <StepThree
          formData={formData}
          setFormData={setFormData}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {currentStep === 4 && <Review formData={formData} prevStep={prevStep} />}
    </div>
  );
}

export default App;
