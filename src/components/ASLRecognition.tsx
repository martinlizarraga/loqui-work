import React from 'react'

interface ASLRecognitionProps {
  isActive: boolean
  onRecognitionResult: (text: string, confidence: number) => void
}

const ASLRecognition: React.FC<ASLRecognitionProps> = ({ isActive, onRecognitionResult }) => {
  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <div 
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: isActive ? '#10b981' : '#6b7280'
          }}
        />
        <span style={{ color: isActive ? '#10b981' : '#6b7280' }}>
          {isActive ? 'Active' : 'Inactive'}
        </span>
      </div>
      
      <p style={{ color: '#666', fontSize: '14px' }}>
        {isActive 
          ? 'Hand detection is running. Show your hands to the camera to see ASL recognition in action.'
          : 'Start the camera to begin ASL recognition.'
        }
      </p>
      
      {isActive && (
        <div className="mt-4 p-3" style={{ backgroundColor: '#f0f9ff', borderRadius: '8px' }}>
          <p style={{ color: '#0369a1', fontSize: '14px' }}>
            💡 Tip: Position your hands clearly in front of the camera with good lighting for best results.
          </p>
        </div>
      )}
    </div>
  )
}

export default ASLRecognition
