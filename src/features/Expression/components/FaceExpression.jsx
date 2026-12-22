
import React, { useEffect, useRef, useState } from "react";

import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision";

import "./FaceExpression.scss";

const FaceExpression = () => {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState("Waiting...");
  const [scores, setScores] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Classify facial expression using blendshape scores
  function classifyExpression(blendshapes) {
    const smileLeft = blendshapes.mouthSmileLeft || 0;
    const smileRight = blendshapes.mouthSmileRight || 0;

    const jawOpen = blendshapes.jawOpen || 0;

    const eyeBlinkLeft = blendshapes.eyeBlinkLeft || 0;
    const eyeBlinkRight = blendshapes.eyeBlinkRight || 0;

    const eyeWideLeft = blendshapes.eyeWideLeft || 0;
    const eyeWideRight = blendshapes.eyeWideRight || 0;

    const smile = (smileLeft + smileRight) / 2;
    const eyeBlink = (eyeBlinkLeft + eyeBlinkRight) / 2;
    const eyeWide = (eyeWideLeft + eyeWideRight) / 2;

    if (smile > 0.5) {
      return "Happy 😊";
    }

    if (jawOpen > 0.5 && eyeWide > 0.3) {
      return "Surprised 😮";
    }

    if (eyeBlink > 0.65) {
      return "Eyes Closed 😑";
    }

    return "Neutral 😐";
  }

  useEffect(() => {
    let isMounted = true;

    async function initializeFaceLandmarker() {
      try {
        // Load MediaPipe vision files
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
        );

        // Initialize Face Landmarker
        const faceLandmarker = await FaceLandmarker.createFromOptions(
          vision,
          {
            baseOptions: {
              modelAssetPath:
                "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",

              delegate: "GPU"
            },

            runningMode: "VIDEO",
            numFaces: 1,
            outputFaceBlendshapes: true
          }
        );

        if (!isMounted) {
          faceLandmarker.close();
          return;
        }

        landmarkerRef.current = faceLandmarker;

        // Request webcam permission
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 640 },
            height: { ideal: 480 }
          },
          audio: false
        });

        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        const video = videoRef.current;

        if (!video) return;

        video.srcObject = stream;

        await new Promise((resolve) => {
          video.onloadeddata = resolve;
        });

        await video.play();

        if (!isMounted) return;

        setLoading(false);

        // Start real-time detection
        detectExpression();

      } catch (err) {
        console.error("MediaPipe initialization error:", err);

        if (isMounted) {
          setError(
            err.name === "NotAllowedError"
              ? "Please allow camera permission."
              : err.message || "Unable to initialize face detection."
          );

          setLoading(false);
        }
      }
    }

    // Detect face and facial expressions
    function detectExpression() {
      if (!isMounted) return;

      const video = videoRef.current;
      const landmarker = landmarkerRef.current;

      if (
        video &&
        landmarker &&
        video.readyState >= 2 &&
        video.videoWidth > 0
      ) {
        try {
          const result = landmarker.detectForVideo(
            video,
            performance.now()
          );

          if (result.faceBlendshapes.length > 0) {
            const categories =
              result.faceBlendshapes[0].categories;

            const blendshapes = {};

            categories.forEach((item) => {
              blendshapes[item.categoryName] = item.score;
            });

            setScores(blendshapes);

            const detectedExpression =
              classifyExpression(blendshapes);

            setExpression(detectedExpression);

          } else {
            setExpression("No Face Detected");
            setScores({});
          }

        } catch (err) {
          console.error("Detection error:", err);
        }
      }

      animationRef.current =
        requestAnimationFrame(detectExpression);
    }

    initializeFaceLandmarker();

    // Cleanup
    return () => {
      isMounted = false;

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
      }

      landmarkerRef.current?.close();

      landmarkerRef.current = null;
      streamRef.current = null;
    };
  }, []);

  return (
    <main className="face-expression">

      <h1>Face Expression Detector</h1>

      {loading && (
        <p>Loading MediaPipe model and camera...</p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      <div className="camera-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
        />
      </div>

      <div className="expression-result">
        <h2>Detected Expression</h2>

        <h1>{expression}</h1>
      </div>

      <div className="blendshape-container">
        <h2>Facial Movement Scores</h2>

        {Object.entries(scores)
          .filter(([name]) =>
            [
              "mouthSmileLeft",
              "mouthSmileRight",
              "jawOpen",
              "eyeBlinkLeft",
              "eyeBlinkRight",
              "eyeWideLeft",
              "eyeWideRight",
              "browInnerUp",
              "browDownLeft",
              "browDownRight"
            ].includes(name)
          )
          .map(([name, score]) => (
            <div className="score-item" key={name}>

              <div className="score-heading">
                <span>{name}</span>

                <span>
                  {(score * 100).toFixed(1)}%
                </span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${score * 100}%`
                  }}
                />
              </div>

            </div>
          ))}
      </div>

    </main>
  );
};

export default FaceExpression;
