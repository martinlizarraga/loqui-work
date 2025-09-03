export interface Point {
  x: number
  y: number
  z: number
}

export interface HandLandmarks {
  palmBase: Point
  thumb: Point[]
  indexFinger: Point[]
  middleFinger: Point[]
  ringFinger: Point[]
  pinky: Point[]
  wrist: Point
}

export interface ASLResult {
  letter: string
  word?: string
  confidence: number
  timestamp: number
}

export interface RecognitionState {
  isProcessing: boolean
  lastResult: ASLResult | null
  confidence: number
  error: string | null
}
