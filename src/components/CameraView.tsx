import React, { useState } from 'react'

interface CameraViewProps {
  isActive: boolean
  onLandmarksDetected: (landmarks: any) => void
}

const CameraView: React.FC<CameraViewProps> = ({ isActive, onLandmarksDetected }) => {
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="card">
      <h3 className="mb-4">Camera View</h3>
      
      {error && (
        <div style={{ 
          color: '#e74c3c', 
          backgroundColor: '#fdf2f2', 
          padding: '12px', 
          borderRadius: '8px', 
          marginBottom: '16px' 
        }}>
          {error}
        </div>
      )}

      <div style={{ position: 'relative', display: 'inline-block' }}>
        {isActive ? (
          <div style={{
            width: '640px',
            height: '480px',
            backgroundColor: '#1f2937',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '18px',
            border: '2px solid #374151'
          }}>
            <div className="text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📹</div>
              <p>Camera Active</p>
              <p style={{ fontSize: '14px', color: '#9ca3af', marginTop: '8px' }}>
                Hand detection placeholder
              </p>
            </div>
          </div>
        ) : (
          <div style={{
            width: '640px',
            height: '480px',
            backgroundColor: '#f0f0f0',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#666',
            fontSize: '18px'
          }}>
            <div className="text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎥</div>
              <p>Camera is inactive</p>
              <p style={{ fontSize: '14px', color: '#9ca3af', marginTop: '8px' }}>
                Click "Start Camera" to begin
              </p>
            </div>
          </div>
        )}
      </div>
      
      <div className="text-center mt-4">
        <p style={{ color: '#666', fontSize: '14px' }}>
          {isActive ? 'Hand detection active' : 'Click "Start Camera" to begin'}
        </p>
      </div>
    </div>
  )
}

export default CameraView
