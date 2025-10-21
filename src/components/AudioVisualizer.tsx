"use client";

import React, { useRef, useEffect } from 'react';
import { useAudio } from '@/contexts/AudioContext';
import { useTheme } from 'next-themes';

export function AudioVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { analyser, isPlaying } = useAudio();
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyser) return;

    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary');
    const [h, s, l] = primaryColor.split(" ").map(parseFloat);
    const colorString = `hsl(${h}, ${s}%, ${l}%)`;

    const bufferLength = analyser.size;
    const barWidth = (canvas.width / bufferLength) * 1.5;

    const draw = () => {
      animationFrameId.current = requestAnimationFrame(draw);
      
      if (!analyser) return;
      const dataArray = analyser.getValue();

      canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
      
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const value = dataArray[i] as number;
        // Normalize the value from -Infinity to 0, to a 0-1 range.
        // A simple approach is to add a large number and then clamp.
        const normalized = (value + 100) / 100;
        const barHeight = Math.max(0, Math.min(1, normalized)) * canvas.height;
        
        canvasCtx.fillStyle = colorString;
        canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        
        x += barWidth + 1;
      }
    };

    if (isPlaying) {
      draw();
    } else {
      canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    }

    return () => {
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [analyser, isPlaying]);

  return <canvas ref={canvasRef} width="120" height="40" />;
}
