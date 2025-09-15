import React, { useState, useCallback } from 'react';
import { Screen, UploadedImage, GeneratedImage } from './types';
import { PROMPTS } from './constants';
import { editImageWithPrompt } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import ResultsGrid from './components/ResultsGrid';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.Upload);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ current: number; total: number }>({ current: 0, total: PROMPTS.length });

  const handleImageUpload = (image: UploadedImage) => {
    setUploadedImage(image);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage) {
      setError("Please upload an image first.");
      return;
    }

    setScreen(Screen.Generating);
    setError(null);
    setProgress({ current: 0, total: PROMPTS.length });
    setGeneratedImages([]);

    try {
      const generationPromises = PROMPTS.map((promptData) =>
        editImageWithPrompt(uploadedImage.base64, uploadedImage.mimeType, promptData.prompt)
          .then(newImageSrc => {
            setProgress(prev => ({ ...prev, current: prev.current + 1 }));
            return {
              id: promptData.id,
              title: promptData.title,
              src: newImageSrc,
            };
          })
      );

      const results = await Promise.all(generationPromises);
      setGeneratedImages(results);
      setScreen(Screen.Results);
    } catch (err) {
      console.error("Error during image generation:", err);
      setError("An error occurred while generating images. Please check the console for details and try again.");
      setScreen(Screen.Upload);
    }
  }, [uploadedImage]);
  
  const handleReset = () => {
    setScreen(Screen.Upload);
    setUploadedImage(null);
    setGeneratedImages([]);
    setError(null);
  }

  const renderScreen = () => {
    switch (screen) {
      case Screen.Upload:
        return (
          <ImageUploader
            onImageUpload={handleImageUpload}
            onGenerate={handleGenerate}
            uploadedImage={uploadedImage}
            error={error}
          />
        );
      case Screen.Generating:
        return <Loader progress={progress.current} total={progress.total} />;
      case Screen.Results:
        return <ResultsGrid images={generatedImages} onReset={handleReset} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center">
        {renderScreen()}
      </main>
      <Footer />
    </div>
  );
};

export default App;