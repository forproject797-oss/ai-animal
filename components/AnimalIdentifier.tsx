
import React, { useState, useCallback } from 'react';
import type { AnimalInfo } from '../types';
import { identifyAnimalAndGetData } from '../services/geminiService';
import Spinner from './Spinner';
import ResultCard from './ResultCard';
import CameraView from './CameraView';
import ImageUploader from './ImageUploader';

type InputMode = 'upload' | 'camera';

const AnimalIdentifier: React.FC = () => {
  const [inputMode, setInputMode] = useState<InputMode>('upload');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [animalInfo, setAnimalInfo] = useState<AnimalInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);

  const resetState = () => {
    setImagePreview(null);
    setAnimalInfo(null);
    setError(null);
  };

  const analyzeImage = useCallback(async (base64Data: string, mimeType: string) => {
    setIsLoading(true);
    resetState();
    setImagePreview(`data:${mimeType};base64,${base64Data}`);
    
    const result = await identifyAnimalAndGetData(base64Data, mimeType);
    
    if (result.animal) {
      setAnimalInfo(result.animal);
    } else {
      setError(result.error || 'Failed to identify the animal. Please try another image.');
    }
    setIsLoading(false);
  }, []);

  const handleImageFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      if (base64String) {
        analyzeImage(base64String, file.type);
      } else {
        setError('Could not process the image file.');
      }
    };
    reader.onerror = () => {
      setError('Error reading the image file.');
    };
    reader.readAsDataURL(file);
  }, [analyzeImage]);

  const handleCameraCapture = useCallback((dataUrl: string) => {
    setIsCameraOpen(false);
    const base64String = dataUrl.split(',')[1];
    if (base64String) {
      analyzeImage(base64String, 'image/jpeg');
    } else {
      setError('Could not process the camera capture.');
    }
  }, [analyzeImage]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 md:p-8">
        <h2 className="text-3xl font-bold text-center text-forest-green mb-2">Identify an Animal</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6">Upload a photo or use your camera to discover an animal's details.</p>

        {isCameraOpen ? (
          <CameraView onCapture={handleCameraCapture} onClose={() => setIsCameraOpen(false)} />
        ) : (
          <>
            <div className="flex justify-center border-b border-gray-200 dark:border-gray-700 mb-6">
              <button
                onClick={() => setInputMode('upload')}
                className={`px-6 py-3 font-semibold text-lg transition-colors duration-300 ${inputMode === 'upload' ? 'border-b-4 border-forest-green text-forest-green' : 'text-gray-500 hover:text-forest-green'}`}
              >
                Upload Image
              </button>
              <button
                onClick={() => setInputMode('camera')}
                className={`px-6 py-3 font-semibold text-lg transition-colors duration-300 ${inputMode === 'camera' ? 'border-b-4 border-forest-green text-forest-green' : 'text-gray-500 hover:text-forest-green'}`}
              >
                Use Camera
              </button>
            </div>

            {inputMode === 'upload' ? (
              <ImageUploader onImageSelect={handleImageFile} />
            ) : (
              <div className="text-center">
                <button
                  onClick={() => { resetState(); setIsCameraOpen(true); }}
                  className="bg-sky-blue hover:bg-sky-blue/90 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105"
                >
                  Open Camera
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-8">
        {isLoading && <Spinner />}
        {error && !isLoading && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}
        {animalInfo && !isLoading && (
          <ResultCard data={animalInfo} imagePreview={imagePreview} />
        )}
      </div>
    </div>
  );
};

export default AnimalIdentifier;
