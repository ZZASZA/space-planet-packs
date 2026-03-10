import { useRef } from 'react'
import { useStarfield } from '../../hooks/useStarfield'

export default function StarfieldBackground() {
  const canvasRef = useRef(null)
  useStarfield(canvasRef)

  return <canvas ref={canvasRef} className="starfield-canvas" />
}
