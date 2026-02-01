import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, Pencil } from 'lucide-react';
import Button from '../components/Button';
import HamburgerMenu from '../components/HamburgerMenu';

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

const PhysicalStatusScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const [isMetric, setIsMetric] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBMIModal, setShowBMIModal] = useState(false);
  
  // Load saved measurements or use defaults
  const getDefaultLatest = (): Measurements => {
    const saved = localStorage.getItem('latestMeasurements');
    if (saved) return JSON.parse(saved);
    return {
      date: '09/25/2025',
      heightCm: 157,
      weightKg: 53.5,
      chestCm: 101.6,
      armsCm: 38.1,
      waistCm: 71.1,
      hipsCm: 68.6,
      thighsCm: 55.9,
      calvesCm: 35.6
    };
  };

  const getDefaultOriginal = (): Measurements => {
    const saved = localStorage.getItem('originalMeasurements');
    if (saved) return JSON.parse(saved);
    return {
      date: '09/01/2025',
      heightCm: 157,
      weightKg: 56.7,
      chestCm: 101.6,
      armsCm: 38.1,
      waistCm: 71.1,
      hipsCm: 68.6,
      thighsCm: 55.9,
      calvesCm: 35.6
    };
  };

  const [latestData, setLatestData] = useState<Measurements>(getDefaultLatest());
  const [originalData, setOriginalData] = useState<Measurements>(getDefaultOriginal());
  
  // Convert date from MM/DD/YYYY to "Month D, YYYY"
  const formatLastUpdatedDate = (dateString: string): string => {
    const [month, day, year] = dateString.split('/');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                        'July', 'August', 'September', 'October', 'November', 'December'];
    const monthIndex = parseInt(month) - 1;
    const dayNum = parseInt(day);
    return `${monthNames[monthIndex]} ${dayNum}, ${year}`;
  };
  
  // Calculate BMI
  const calculateBMI = (weightKg: number, heightCm: number): string => {
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    return bmi.toFixed(1);
  };

  // Conversion functions
  const cmToFeetInches = (cm: number): string => {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}'${inches}"`;
  };

  const cmToInches = (cm: number): string => {
    return `${Math.round(cm / 2.54)}"`;
  };

  const kgToLbs = (kg: number): string => {
    return `${Math.round(kg * 2.20462)}lbs`;
  };

  // Latest measurements - computed based on isMetric
  const latest = {
    date: latestData.date,
    height: isMetric ? (
      <>157<span className="text-sm"> cm</span></>
    ) : (
      cmToFeetInches(latestData.heightCm)
    ),
    weight: isMetric ? (
      <>53.5<span className="text-sm"> kg</span></>
    ) : (
      kgToLbs(latestData.weightKg)
    ),
    bmi: calculateBMI(latestData.weightKg, latestData.heightCm),
    chest: isMetric ? (
      <>101.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.chestCm)
    ),
    arms: isMetric ? (
      <>38.1<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.armsCm)
    ),
    waist: isMetric ? (
      <>71.1<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.waistCm)
    ),
    hips: isMetric ? (
      <>68.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.hipsCm)
    ),
    thighs: isMetric ? (
      <>55.9<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.thighsCm)
    ),
    calves: isMetric ? (
      <>35.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(latestData.calvesCm)
    ),
  };
  
  // Original measurements - computed based on isMetric
  const original = {
    date: originalData.date,
    height: isMetric ? (
      <>157<span className="text-sm"> cm</span></>
    ) : (
      cmToFeetInches(originalData.heightCm)
    ),
    weight: isMetric ? (
      <>56.7<span className="text-sm"> kg</span></>
    ) : (
      kgToLbs(originalData.weightKg)
    ),
    bmi: calculateBMI(originalData.weightKg, originalData.heightCm),
    chest: isMetric ? (
      <>101.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.chestCm)
    ),
    arms: isMetric ? (
      <>38.1<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.armsCm)
    ),
    waist: isMetric ? (
      <>71.1<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.waistCm)
    ),
    hips: isMetric ? (
      <>68.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.hipsCm)
    ),
    thighs: isMetric ? (
      <>55.9<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.thighsCm)
    ),
    calves: isMetric ? (
      <>35.6<span className="text-sm"> cm</span></>
    ) : (
      cmToInches(originalData.calvesCm)
    ),
  };

  const handleUpdate = () => {
    // Enter edit mode
    setIsEditing(true);
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('latestMeasurements', JSON.stringify(latestData));
    localStorage.setItem('originalMeasurements', JSON.stringify(originalData));
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to saved values
    setLatestData(getDefaultLatest());
    setOriginalData(getDefaultOriginal());
    setIsEditing(false);
  };

  const updateLatestField = (field: keyof Measurements, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setLatestData({ ...latestData, [field]: numValue });
    }
  };

  const updateOriginalField = (field: keyof Measurements, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setOriginalData({ ...originalData, [field]: numValue });
    }
  };

  const renderMeasurementField = (
    label: string,
    value: number,
    field: keyof Measurements,
    isLatest: boolean
  ) => {
    const displayValue = isMetric ? value.toFixed(0) : (value / 2.54).toFixed(0);
    const unit = isMetric ? 'cm' : 'in';

    if (isEditing) {
      return (
        <div className="bg-[#1A1A1A] rounded-lg p-4">
          <div className="text-[#A0A0A0] text-xs mb-1">{label}</div>
          <input
            type="number"
            step="1"
            value={displayValue}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              const cmValue = isMetric ? val : val * 2.54;
              if (isLatest) {
                updateLatestField(field, cmValue.toString());
              } else {
                updateOriginalField(field, cmValue.toString());
              }
            }}
            className="w-full bg-[#2A2A2A] text-white text-xl px-2 py-1 rounded border-2 border-[#FAFF04] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <div className="text-[#A0A0A0] text-xs mt-1">{unit}</div>
        </div>
      );
    }

    return (
      <div className="bg-[#1A1A1A] rounded-lg p-4">
        <div className="text-[#A0A0A0] text-xs mb-1">{label}</div>
        <div className="text-white text-xl break-words">
          {displayValue}<span className="text-sm"> {unit}</span>
        </div>
      </div>
    );
  };

  const renderWeightField = (value: number, isLatest: boolean) => {
    const displayValue = isMetric ? value.toFixed(0) : (value * 2.20462).toFixed(0);
    const unit = isMetric ? 'kg' : 'lbs';

    if (isEditing) {
      return (
        <div>
          <div className="text-[#A0A0A0] text-xs mb-1">Weight</div>
          <input
            type="number"
            step="1"
            value={displayValue}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              const kgValue = isMetric ? val : val / 2.20462;
              if (isLatest) {
                updateLatestField('weightKg', kgValue.toString());
              } else {
                updateOriginalField('weightKg', kgValue.toString());
              }
            }}
            className="w-full bg-[#2A2A2A] text-white text-xl px-2 py-1 rounded border-2 border-[#FAFF04] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <div className="text-[#A0A0A0] text-xs mt-1">{unit}</div>
        </div>
      );
    }

    return (
      <div>
        <div className="text-[#A0A0A0] text-xs mb-1">Weight</div>
        <div className="text-white text-xl">
          {displayValue}<span className="text-sm"> {unit}</span>
        </div>
      </div>
    );
  };

  const renderHeightField = (value: number, isLatest: boolean) => {
    if (isEditing) {
      if (isMetric) {
        // Metric mode - show centimeters
        const displayValue = value.toFixed(0);
        
        return (
          <div>
            <div className="text-[#A0A0A0] text-xs mb-1">Height</div>
            <input
              type="number"
              step="1"
              value={displayValue}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (isLatest) {
                  updateLatestField('heightCm', val.toString());
                } else {
                  updateOriginalField('heightCm', val.toString());
                }
              }}
              className="w-full bg-[#2A2A2A] text-white text-xl px-2 py-1 rounded border-2 border-[#FAFF04] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <div className="text-[#A0A0A0] text-xs mt-1">cm</div>
          </div>
        );
      } else {
        // Imperial mode - show feet and inches
        const totalInches = value / 2.54;
        const feet = Math.floor(totalInches / 12);
        const inches = Math.round(totalInches % 12);
        
        return (
          <div>
            <div className="text-[#A0A0A0] text-xs mb-1">Height</div>
            <div className="flex gap-1">
              <div style={{ flex: '0 0 35%' }}>
                <input
                  type="number"
                  step="1"
                  value={feet}
                  onChange={(e) => {
                    const ft = parseFloat(e.target.value) || 0;
                    const currentInches = inches || 0;
                    const totalIn = (ft * 12) + currentInches;
                    const cmValue = totalIn * 2.54;
                    if (isLatest) {
                      updateLatestField('heightCm', cmValue.toString());
                    } else {
                      updateOriginalField('heightCm', cmValue.toString());
                    }
                  }}
                  className="w-full bg-[#2A2A2A] text-white text-xl px-1 py-1 rounded border-2 border-[#FAFF04] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <div className="text-[#A0A0A0] text-xs mt-1">ft</div>
              </div>
              <div style={{ flex: '0 0 calc(65% - 4px)' }}>
                <input
                  type="number"
                  step="1"
                  value={inches}
                  onChange={(e) => {
                    const in_ = parseFloat(e.target.value) || 0;
                    const totalIn = (feet * 12) + in_;
                    const cmValue = totalIn * 2.54;
                    if (isLatest) {
                      updateLatestField('heightCm', cmValue.toString());
                    } else {
                      updateOriginalField('heightCm', cmValue.toString());
                    }
                  }}
                  className="w-full bg-[#2A2A2A] text-white text-xl px-1 py-1 rounded border-2 border-[#FAFF04] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <div className="text-[#A0A0A0] text-xs mt-1">in</div>
              </div>
            </div>
          </div>
        );
      }
    }

    return (
      <div>
        <div className="text-[#A0A0A0] text-xs mb-1">Height</div>
        <div className="text-white text-xl">{latest.height}</div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-2" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        {userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}'s<br />Physical Status
      </h1>
      
      <p className="text-[#A0A0A0] text-sm mb-6">
        Last updated {formatLastUpdatedDate(latestData.date)}.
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
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#A0A0A0]">Latest<br />Measurements</h2>
          <span className="text-xs text-[#606060]">{latest.date}</span>
        </div>
        
        {/* Height, Weight, BMI */}
        <div className="bg-[#1A1A1A] rounded-lg p-4 mb-3">
          <div className="grid grid-cols-3 gap-4">
            {renderHeightField(latestData.heightCm, true)}
            {renderWeightField(latestData.weightKg, true)}
            <div style={{ marginLeft: '17px' }}>
              <div className="text-[#A0A0A0] text-xs mb-1">BMI</div>
              <div className="text-white text-xl">{latest.bmi}</div>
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
          {renderMeasurementField('Chest', latestData.chestCm, 'chestCm', true)}
          {renderMeasurementField('Arms', latestData.armsCm, 'armsCm', true)}
          {renderMeasurementField('Waist', latestData.waistCm, 'waistCm', true)}
        </div>
        
        {/* Hips, Thighs, Calves */}
        <div className="grid grid-cols-3 gap-3">
          {renderMeasurementField('Hips', latestData.hipsCm, 'hipsCm', true)}
          {renderMeasurementField('Thighs', latestData.thighsCm, 'thighsCm', true)}
          {renderMeasurementField('Calves', latestData.calvesCm, 'calvesCm', true)}
        </div>
      </div>

      {/* Original Measurements */}
      <div className="bg-[#2A2A2A] rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#A0A0A0]">Original Measurements</h2>
          <span className="text-xs text-[#606060]">{original.date}</span>
        </div>
        
        {/* Height, Weight, BMI */}
        <div className="bg-[#1A1A1A] rounded-lg p-4 mb-3">
          <div className="grid grid-cols-3 gap-4">
            {renderHeightField(originalData.heightCm, false)}
            {renderWeightField(originalData.weightKg, false)}
            <div style={{ marginLeft: '17px' }}>
              <div className="text-[#A0A0A0] text-xs mb-1">BMI</div>
              <div className="text-white text-xl">{original.bmi}</div>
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
          {renderMeasurementField('Chest', originalData.chestCm, 'chestCm', false)}
          {renderMeasurementField('Arms', originalData.armsCm, 'armsCm', false)}
          {renderMeasurementField('Waist', originalData.waistCm, 'waistCm', false)}
        </div>
        
        {/* Hips, Thighs, Calves */}
        <div className="grid grid-cols-3 gap-3">
          {renderMeasurementField('Hips', originalData.hipsCm, 'hipsCm', false)}
          {renderMeasurementField('Thighs', originalData.thighsCm, 'thighsCm', false)}
          {renderMeasurementField('Calves', originalData.calvesCm, 'calvesCm', false)}
        </div>
      </div>

      {/* Update Button */}
      <Button
        onClick={handleUpdate}
        variant="primary"
        fullWidth
      >
        Update Physical Status
      </Button>

      {isEditing && (
        <div className="mt-3 space-y-3">
          <Button
            onClick={handleSave}
            variant="primary"
            fullWidth
          >
            Save Changes
          </Button>
          <button
            onClick={handleCancel}
            className="w-full py-4 text-[#A0A0A0] text-sm hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
      
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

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
              
              <p className="text-[#808080] text-xs mb-6 leading-relaxed">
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

export default PhysicalStatusScreen;