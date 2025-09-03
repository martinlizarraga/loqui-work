import React, { useState } from 'react'
import CameraView from './components/CameraView'
import ASLRecognition from './components/ASLRecognition'
import SubtitleDisplay from './components/SubtitleDisplay'
import { HandLandmarks } from './types/handLandmarks'

function App() {
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [recognizedText, setRecognizedText] = useState<string>('')
  const [confidence, setConfidence] = useState<number>(0)

  const handleCameraToggle = () => {
    setIsCameraActive(!isCameraActive)
  }

  const handleRecognitionResult = (text: string, conf: number) => {
    setRecognizedText(text)
    setConfidence(conf)
  }

  return (
    <div className="container">
      <header className="text-center mb-6">
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: 'white',
          textShadow: '0 4px 8px rgba(0,0,0,0.3)',
          marginBottom: '8px'
        }}>
          Loqui
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'rgba(255,255,255,0.9)',
          marginBottom: '24px'
        }}>
          Real-time ASL Recognition
        </p>
        <button 
          className="btn" 
          onClick={handleCameraToggle}
        >
          {isCameraActive ? 'Stop Camera' : 'Start Camera'}
        </button>
      </header>

      <div className="flex gap-6" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 2 }}>
          <CameraView 
            isActive={isCameraActive}
            onLandmarksDetected={(landmarks) => {
              // This will be handled by ASLRecognition component
            }}
          />
        </div>
        
        <div style={{ flex: 1 }}>
          <div className="card mb-4">
            <h3 className="mb-4">Recognition Status</h3>
            <ASLRecognition 
              isActive={isCameraActive}
              onRecognitionResult={handleRecognitionResult}
            />
          </div>
          
          <div className="card">
            <h3 className="mb-4">Live Subtitles</h3>
            <SubtitleDisplay 
              text={recognizedText}
              confidence={confidence}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
