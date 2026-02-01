import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, ChevronLeft } from 'lucide-react';

interface Measurements {
  date: string;
  heightCm: number;
  weightKg: number;
  chestCm: number;
  armsCm: number;
  waistCm: number;
  hipsCm: number;
  thighsCm: number;
  calvesCm: number;
}

const OnboardingPhysicalStatusScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const [isMetric, setIsMetric] = useState(false);
  const [showBMIModal, setShowBMIModal] = useState(false);
  
  // Get today's date in MM/DD/YYYY format
  const getTodayDate = (): string => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const year = today.getFullYear();
    return `${month}/${day}/${year}`;
  };

  const [measurements, setMeasurements] = useState<Measurements>({
    date: getTodayDate(),
    heightCm: 170,
    weightKg: 70,
    chestCm: 95,
    armsCm: 35,
    waistCm: 80,
    hipsCm: 95,
    thighsCm: 55,
    calvesCm: 37
  });

  const handleContinue = () => {
    // Save measurements to localStorage (both as latest and original)
    localStorage.setItem('latestMeasurements', JSON.stringify(measurements));
    localStorage.setItem('originalMeasurements', JSON.stringify(measurements));
    
    // Navigate to health goals setup
    navigate('/onboarding-health-goals');
  };

  const handleBack = () => {
    // Navigate back to sign up screen
    navigate('/signup');
  };

  const updateField = (field: keyof Measurements, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setMeasurements({ ...measurements, [field]: numValue });
    } else if (value === '') {
      setMeasurements({ ...measurements, [field]: 0 });
    }
  };

  const renderInputField = (
    label: string,
    value: number,
    field: keyof Measurements,
    placeholder: string
  ) => {
    const displayValue = isMetric ? value.toFixed(0) : (value / 2.54).toFixed(0);
    const unit = isMetric ? 'cm' : 'in';

    return (
      <div className="bg-[#1A1A1A] rounded-lg p-4">
        <label className="text-[#A0A0A0] text-xs mb-2 block">{label}</label>
        <input
          type="number"
          step="1"
          value={displayValue}
          placeholder={placeholder}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            const cmValue = isMetric ? val : val * 2.54;
            updateField(field, cmValue.toString());
          }}
          className="w-full bg-[#2A2A2A] text-white text-xl px-3 py-2 rounded outline-none focus:ring-2 focus:ring-[#FAFF04] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <div className="text-[#A0A0A0] text-xs mt-1">{unit}</div>
      </div>
    );
  };

  const renderWeightField = () => {
    const displayValue = isMetric ? measurements.weightKg.toFixed(0) : (measurements.weightKg * 2.20462).toFixed(0);
    const unit = isMetric ? 'kg' : 'lbs';

    return (
      <div>
        <label className="text-[#A0A0A0] text-xs mb-2 block">Weight</label>
        <input
          type="number"
          step="1"
          value={displayValue}
          placeholder={isMetric ? "70" : "154"}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            const kgValue = isMetric ? val : val / 2.20462;
            updateField('weightKg', kgValue.toString());
          }}
          className="w-full bg-[#2A2A2A] text-white text-xl px-3 py-2 rounded outline-none focus:ring-2 focus:ring-[#FAFF04] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <div className="text-[#A0A0A0] text-xs mt-1">{unit}</div>
      </div>
    );
  };

  const renderHeightField = () => {
    if (isMetric) {
      // Metric mode - show centimeters
      const displayValue = measurements.heightCm.toFixed(0);
      
      return (
        <div>
          <label className="text-[#A0A0A0] text-xs mb-2 block">Height</label>
          <input
            type="number"
            step="1"
            value={displayValue}
            placeholder="170"
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              updateField('heightCm', val.toString());
            }}
            className="w-full bg-[#2A2A2A] text-white text-xl px-3 py-2 rounded outline-none focus:ring-2 focus:ring-[#FAFF04] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <div className="text-[#A0A0A0] text-xs mt-1">cm</div>
        </div>
      );
    } else {
      // Imperial mode - show feet and inches
      const totalInches = measurements.heightCm / 2.54;
      const feet = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      
      return (
        <div>
          <label className="text-[#A0A0A0] text-xs mb-2 block">Height</label>
          <div className="flex gap-2">
            <div style={{ flex: '0 0 35%' }}>
              <input
                type="number"
                step="1"
                value={feet}
                placeholder="5"
                onChange={(e) => {
                  const ft = parseFloat(e.target.value) || 0;
                  const currentInches = inches || 0;
                  const totalIn = (ft * 12) + currentInches;
                  const cmValue = totalIn * 2.54;
                  updateField('heightCm', cmValue.toString());
                }}
                className="w-full bg-[#2A2A2A] text-white text-xl px-2 py-2 rounded outline-none focus:ring-2 focus:ring-[#FAFF04] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <div className="text-[#A0A0A0] text-xs mt-1">ft</div>
            </div>
            <div style={{ flex: '0 0 calc(65% - 8px)' }}>
              <input
                type="number"
                step="1"
                value={inches}
                placeholder="6"
                onChange={(e) => {
                  const in_ = parseFloat(e.target.value) || 0;
                  const totalIn = (feet * 12) + in_;
                  const cmValue = totalIn * 2.54;
                  updateField('heightCm', cmValue.toString());
                }}
                className="w-full bg-[#2A2A2A] text-white text-xl px-2 py-2 rounded outline-none focus:ring-2 focus:ring-[#FAFF04] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <div className="text-[#A0A0A0] text-xs mt-1">in</div>
            </div>
          </div>
        </div>
      );
    }
  };

  const calculateBMI = (): string => {
    if (measurements.heightCm <= 0 || measurements.weightKg <= 0) return '0.0';
    const heightM = measurements.heightCm / 100;
    const bmi = measurements.weightKg / (heightM * heightM);
    return bmi.toFixed(1);
  };

  const formatLastUpdatedDate = (date: string): string => {
    const [month, day, year] = date.split('/');
    return `${month}/${day}/${year}`;
  };

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button className="p-0">
          <div className="w-6 h-6" />
        </button>
      </div>

      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-2" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        Let's Track Your Progress!
      </h1>
      
      <p className="text-[#A0A0A0] text-sm mb-6">
        Enter your current measurements to track your transformation over the next 30 days.
      </p>

      {/* Metric/Imperial Toggle */}
      <div className="bg-[#2A2A2A] rounded-lg p-1 flex mb-6">
        <button
          onClick={() => setIsMetric(true)}
          className={`flex-1 py-3 rounded-md transition-colors ${
            isMetric ? 'bg-[#1A1A1A] text-white' : 'text-[#A0A0A0]'
          }`}
        >
          Metric
        </button>
        <button
          onClick={() => setIsMetric(false)}
          className={`flex-1 py-3 rounded-md transition-colors ${
            !isMetric ? 'bg-[#1A1A1A] text-white' : 'text-[#A0A0A0]'
          }`}
        >
          Imperial
        </button>
      </div>

      {/* Latest Measurements */}
      <div className="bg-[#2A2A2A] rounded-lg p-4 mb-6">
        <div className="mb-4">
          <h2 className="text-[#A0A0A0]">Latest<br />Measurements</h2>
        </div>
        
        {/* Height, Weight, BMI */}
        <div className="bg-[#1A1A1A] rounded-lg p-4 mb-3">
          <div className="grid grid-cols-3 gap-4">
            {renderHeightField()}
            {renderWeightField()}
            <div style={{ marginLeft: '17px' }}>
              <label className="text-[#A0A0A0] text-xs mb-2 block">BMI</label>
              <div className="text-white text-xl pt-2">{calculateBMI()}</div>
              <button 
                onClick={() => setShowBMIModal(true)}
                className="text-[#FAFF04] text-xs mt-1 hover:underline"
              >
                Read More
              </button>
            </div>
          </div>
        </div>
        
        {/* Chest, Arms, Waist */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          {renderInputField('Chest', measurements.chestCm, 'chestCm', isMetric ? '95' : '37')}
          {renderInputField('Arms', measurements.armsCm, 'armsCm', isMetric ? '35' : '14')}
          {renderInputField('Waist', measurements.waistCm, 'waistCm', isMetric ? '80' : '31')}
        </div>
        
        {/* Hips, Thighs, Calves */}
        <div className="grid grid-cols-3 gap-3">
          {renderInputField('Hips', measurements.hipsCm, 'hipsCm', isMetric ? '95' : '37')}
          {renderInputField('Thighs', measurements.thighsCm, 'thighsCm', isMetric ? '55' : '22')}
          {renderInputField('Calves', measurements.calvesCm, 'calvesCm', isMetric ? '37' : '15')}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex items-center justify-end gap-4">
        <button
          onClick={handleContinue}
          className="flex items-center gap-3 group"
        >
          <span className="text-[#FAFF04] font-medium text-lg">Continue</span>
          <div className="w-11 h-11 bg-[#FAFF04] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <ArrowRight className="w-6 h-6 text-black" />
          </div>
        </button>
      </div>

      {/* BMI Information Modal */}
      {showBMIModal && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center px-5"
            onClick={() => setShowBMIModal(false)}
          >
            {/* Modal */}
            <div 
              className="bg-[#1A1A1A] rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 
                className="text-white text-xl mb-4"
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                Understanding BMI
              </h3>
              <p className="text-[#A0A0A0] mb-4 leading-relaxed text-sm">
                Body Mass Index (BMI) is a measure of body fat based on height and weight. It's calculated by dividing your weight in kilograms by your height in meters squared.
              </p>
              
              <div className="space-y-3 mb-6">
                <div className="bg-[#2A2A2A] rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between">
                    <div className="text-white font-medium">Underweight</div>
                    <div className="text-[#A0A0A0] text-sm">BMI less than 18.5</div>
                  </div>
                </div>
                
                <div className="bg-[#2A2A2A] rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between">
                    <div className="text-white font-medium">Normal Weight</div>
                    <div className="text-[#A0A0A0] text-sm">BMI 18.5 to 24.9</div>
                  </div>
                </div>
                
                <div className="bg-[#2A2A2A] rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between">
                    <div className="text-white font-medium">Overweight</div>
                    <div className="text-[#A0A0A0] text-sm">BMI 25 to 29.9</div>
                  </div>
                </div>
                
                <div className="bg-[#2A2A2A] rounded-lg px-3 py-2">
                  <div className="flex items-center justify-between">
                    <div className="text-white font-medium">Obese</div>
                    <div className="text-[#A0A0A0] text-sm">BMI 30 or greater</div>
                  </div>
                </div>
              </div>
              
              <p className="text-[#606060] text-xs mb-6 leading-relaxed">
                Note: BMI is a general indicator and may not accurately reflect body composition for athletes, pregnant women, or individuals with high muscle mass. Consult a healthcare professional for personalized health advice.
              </p>
              
              <button
                onClick={() => setShowBMIModal(false)}
                className="w-full py-4 bg-[#FAFF04] text-black rounded-full font-medium hover:bg-[#e8f004] transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OnboardingPhysicalStatusScreen;