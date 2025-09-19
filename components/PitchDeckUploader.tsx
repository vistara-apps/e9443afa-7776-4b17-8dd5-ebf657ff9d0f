'use client';

import { useState, useCallback } from 'react';
import { Upload, File, X, CheckCircle } from 'lucide-react';

export function PitchDeckUploader() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [elevatorPitch, setElevatorPitch] = useState('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const file = files[0];
    
    if (file && (file.type === 'application/pdf' || file.type.includes('presentation'))) {
      setUploadedFile(file);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!uploadedFile && !elevatorPitch.trim()) return;
    
    setIsUploading(true);
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsUploading(false);
    // TODO: Implement actual upload and analysis
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  return (
    <div className="card">
      <h2 className="text-h2 text-text-primary mb-6">Upload Your Pitch</h2>
      
      {/* File Upload Area */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text-primary mb-2">
          Pitch Deck (PDF or PowerPoint)
        </label>
        
        {!uploadedFile ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
              isDragging 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-text-secondary mb-2">
              Drag and drop your pitch deck here, or
            </p>
            <label className="inline-block cursor-pointer text-primary hover:text-primary/80 font-medium">
              browse files
              <input
                type="file"
                accept=".pdf,.ppt,.pptx"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
            <p className="text-sm text-text-secondary mt-2">
              Supports PDF, PPT, PPTX (max 10MB)
            </p>
          </div>
        ) : (
          <div className="border border-gray-300 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center">
              <File className="w-8 h-8 text-primary mr-3" />
              <div>
                <p className="font-medium text-text-primary">{uploadedFile.name}</p>
                <p className="text-sm text-text-secondary">
                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="text-gray-400 hover:text-red-500 transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Elevator Pitch Text */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text-primary mb-2">
          Elevator Pitch (Optional)
        </label>
        <textarea
          value={elevatorPitch}
          onChange={(e) => setElevatorPitch(e.target.value)}
          rows={4}
          className="input-field"
          placeholder="Describe your startup in 2-3 sentences. What problem do you solve and how?"
        />
        <p className="text-sm text-text-secondary mt-1">
          {elevatorPitch.length}/500 characters
        </p>
      </div>

      {/* Feedback Categories */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text-primary mb-3">
          Focus Areas for Feedback
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            'Clarity',
            'Market Size',
            'Business Model',
            'Team',
            'Traction',
            'Competition',
            'Financial Projections',
            'Go-to-Market Strategy',
          ].map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
                defaultChecked
              />
              <span className="text-sm text-text-secondary">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={(!uploadedFile && !elevatorPitch.trim()) || isUploading}
        className="btn-primary w-full flex items-center justify-center"
      >
        {isUploading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Analyzing...
          </>
        ) : (
          <>
            <CheckCircle className="w-4 h-4 mr-2" />
            Get AI Feedback
          </>
        )}
      </button>
    </div>
  );
}
