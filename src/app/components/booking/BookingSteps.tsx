import { Check } from 'lucide-react';

interface BookingStepsProps {
  currentStep: number;
}

export default function BookingSteps({ currentStep }: BookingStepsProps) {
  const steps = [
    { number: 1, title: 'Choose Service' },
    { number: 2, title: 'Pick Date & Time' },
    { number: 3, title: 'Your Details' },
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                  currentStep > step.number
                    ? 'bg-espresso text-white'
                    : currentStep === step.number
                    ? 'bg-copper text-white ring-4 ring-copper/20'
                    : 'bg-cream-dark text-taupe'
                }`}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`mt-2 text-sm font-medium hidden sm:block ${
                  currentStep >= step.number ? 'text-espresso' : 'text-taupe'
                }`}
              >
                {step.title}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 w-16 sm:w-24 md:w-32 mx-2 transition-all ${
                  currentStep > step.number ? 'bg-copper' : 'bg-cream-dark'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Mobile step titles */}
      <div className="sm:hidden text-center mt-4">
        <p className="text-sm font-medium text-espresso">{steps[currentStep - 1].title}</p>
      </div>
    </div>
  );
}
