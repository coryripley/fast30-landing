import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Camera, Upload, X } from 'lucide-react';
import Button from '../components/Button';

const UpdateProfileImageScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(
    'https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  );

  const handleTakePhoto = () => {
    // Create file input element for camera
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment'; // This will trigger camera on mobile devices
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const url = event.target?.result as string;
          setPreviewUrl(url);
          setSelectedImage(url);
        };
        reader.readAsDataURL(file);
      }
    };
    
    input.click();
  };

  const handleUploadPhoto = () => {
    // Create file input element for gallery
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const url = event.target?.result as string;
          setPreviewUrl(url);
          setSelectedImage(url);
        };
        reader.readAsDataURL(file);
      }
    };
    
    input.click();
  };

  const handleRemovePhoto = () => {
    setPreviewUrl('https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral');
    setSelectedImage(null);
  };

  const handleSave = () => {
    if (selectedImage) {
      // In a real app, you would upload to server and save the URL
      localStorage.setItem('profileImage', selectedImage);
      // Dispatch custom event to notify all components
      window.dispatchEvent(new Event('profileImageUpdated'));
    }
    navigate(-1); // Go back to previous screen
  };

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-2" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        Update Profile<br />Image
      </h1>
      
      <p className="text-[#A0A0A0] text-sm mb-8">
        Take a new photo or upload from your gallery
      </p>
      
      {/* Profile Image Preview */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <img 
            src={previewUrl}
            alt="Profile Preview" 
            className="w-48 h-48 rounded-full object-cover border-4 border-[#1A1A1A]"
          />
          {selectedImage && (
            <button 
              onClick={handleRemovePhoto}
              className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="space-y-4 mb-8">
        {/* Take Photo */}
        <button
          onClick={handleTakePhoto}
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4 hover:border-[#FAFF04] transition-colors"
        >
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Camera className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-medium mb-1">Take A Photo</h3>
            <p className="text-sm text-[#A0A0A0]">Use your camera to take a new photo</p>
          </div>
        </button>
        
        {/* Upload from Gallery */}
        <button
          onClick={handleUploadPhoto}
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4 hover:border-[#FAFF04] transition-colors"
        >
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Upload className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-medium mb-1">Upload From Gallery</h3>
            <p className="text-sm text-[#A0A0A0]">Choose a photo from your device</p>
          </div>
        </button>
      </div>
      
      {/* Save Button */}
      <Button
        onClick={handleSave}
        variant="primary"
        fullWidth
        disabled={!selectedImage}
      >
        Save profile image
      </Button>
      
      {selectedImage && (
        <button
          onClick={handleRemovePhoto}
          className="w-full mt-4 text-[#A0A0A0] text-sm hover:text-white transition-colors"
        >
          Reset to default
        </button>
      )}
    </div>
  );
};

export default UpdateProfileImageScreen;