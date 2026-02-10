import React, { useEffect, useRef } from "react";

export default function CameraComponent() {
  const videoRef = useRef(null);

  useEffect(() => {
    async function enableCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }

    enableCamera();
  }, []);

  return (
    <div>
      <h1>Camera Preview</h1>
      <video ref={videoRef} autoPlay width="400" />
    </div>
  );
}