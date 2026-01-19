"use client";

import { useEffect, useRef } from "react";

export default function MeshBackground() {
    const canvasRef = useRef < HTMLCanvasElement > (null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resize);
        resize();

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Configuration
            const space = 50; // Grid spacing
            const offsetSpeed = 0.8; // Speed of movement

            time += offsetSpeed;

            const offsetX = time % space;
            const offsetY = time % space;

            ctx.lineWidth = 0.5;
            ctx.strokeStyle = "rgba(83, 91, 88, 0.69)"; // Very thin gray lines

            // Draw vertical lines
            for (let x = -space + (offsetX % space); x < canvas.width + space; x += space) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }

            // Draw horizontal lines
            for (let y = -space + (offsetY % space); y < canvas.height + space; y += space) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }

            // Optional: Add a subtle diagonal mesh or distortion here if requested, 
            // but for "mesh like" a grid is the foundation. 
            // Let's add cross lines for a clearer mesh feel?
            // No, simple grid is cleaner and fits "lines very thin".

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
        />
    );
}
