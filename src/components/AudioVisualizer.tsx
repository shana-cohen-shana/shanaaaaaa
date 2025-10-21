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
    const dataArray = new Uint8Array(bufferLength);
    const barWidth = (canvas.width / bufferLength) * 1.5;

    const draw = () => {
      animationFrameId.current = requestAnimationFrame(draw);
      
      analyser.getFrequencyData(dataArray);

      canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
      
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        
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
