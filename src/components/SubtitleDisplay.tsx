import React from 'react'

interface SubtitleDisplayProps {
  text: string
  confidence: number
}

const SubtitleDisplay: React.FC<SubtitleDisplayProps> = ({ text, confidence }) => {
  return (
    <div>
      {text ? (
        <div>
          <div className="mb-4">
            <h4 style={{ color: '#374151', marginBottom: '8px' }}>Recognized Text:</h4>
            <div 
              style={{
                backgroundColor: '#f3f4f6',
                padding: '16px',
                borderRadius: '8px',
                border: '2px solid #d1d5db',
                minHeight: '60px',
                display: 'flex',
                alignItems: 'center',
                fontSize: '18px',
                fontWeight: '500',
                color: '#111827'
              }}
            >
              {text}
            </div>
          </div>
          
          <div>
            <h4 style={{ color: '#374151', marginBottom: '8px' }}>Confidence:</h4>
            <div className="flex items-center gap-3">
              <div 
                style={{
                  flex: 1,
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}
              >
                <div 
                  style={{
                    width: `${confidence * 100}%`,
                    height: '100%',
                    backgroundColor: confidence > 0.7 ? '#10b981' : confidence > 0.4 ? '#f59e0b' : '#ef4444',
                    transition: 'width 0.3s ease'
                  }}
                />
              </div>
              <span style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                minWidth: '40px'
              }}>
                {Math.round(confidence * 100)}%
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div 
          style={{
            backgroundColor: '#f9fafb',
            padding: '40px 20px',
            borderRadius: '8px',
            textAlign: 'center',
            color: '#9ca3af'
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>👋</div>
          <p style={{ fontSize: '16px', marginBottom: '8px' }}>No text recognized yet</p>
          <p style={{ fontSize: '14px' }}>Start the camera and make ASL signs to see live subtitles</p>
        </div>
      )}
    </div>
  )
}

export default SubtitleDisplay
