// app/MatrixBackground.jsx
"use client";
import { useEffect, useRef } from "react";

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Characters to use (Katakana + Numbers + Latin)
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*010101";
    const matrix = letters.split("");

    const fontSize = 14;
    const columns = canvas.width / fontSize; // Number of columns

    // An array of drops - one per column
    // 1 = y coordinate of the drop (initially at top)
    const drops = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = 1; 
    }

    const draw = () => {
      // Black BG with very low opacity to create the "trail" effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#0F0"; // Green Text
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < drops.length; i++) {
        // Pick a random character
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        
        // Draw the character
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly after it crosses screen
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
      }
    };

    // Run the animation loop every 33ms
    const interval = setInterval(draw, 33);

    // Cleanup when component closes
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-25 pointer-events-none"
    />
  );
};

export default MatrixBackground;