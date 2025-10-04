import React, { useRef, useEffect, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';

const WebcamFeed = ({ onDetection }) => {
  const webcamRef = useRef(null);
  const [model, setModel] = useState(null);
  const [detections, setDetections] = useState([]);
  const [isDetecting, setIsDetecting] = useState(true);

  useEffect(() => {
    const loadModel = async () => {
      const loadedModel = await cocoSsd.load();
      setModel(loadedModel);
    };
    loadModel();
  }, []);

  const detectObjects = useCallback(async () => {
    if (
      isDetecting &&
      model &&
      webcamRef.current &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const predictions = await model.detect(video);
      setDetections(predictions);

      if (predictions.length > 0) {
        // For simplicity, we'll just take the first prediction
        onDetection(predictions[0]);
        setIsDetecting(false); // Stop detecting to avoid spamming
        setTimeout(() => setIsDetecting(true), 3000); // Resume after 3 seconds
      }
    }
  }, [isDetecting, model, onDetection]);

  useEffect(() => {
    const detectionInterval = setInterval(() => {
      detectObjects();
    }, 1000); // Run detection every second

    return () => clearInterval(detectionInterval);
  }, [detectObjects]);

  const renderDetections = () => {
    return detections.map((prediction, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: `${prediction.bbox[0]}px`,
          top: `${prediction.bbox[1]}px`,
          width: `${prediction.bbox[2]}px`,
          height: `${prediction.bbox[3]}px`,
          border: '2px solid #00FF00',
          color: '#00FF00',
          backgroundColor: 'rgba(0, 255, 0, 0.1)',
          padding: '2px',
          fontSize: '12px',
        }}
      >
        {`${prediction.class} (${Math.round(prediction.score * 100)}%)`}
      </div>
    ));
  };

  return (
    <div className="webcam-feed">
      <h3>Live Webcam Feed</h3>
      <div style={{ position: 'relative' }}>
        <Webcam
          ref={webcamRef}
          muted={true}
          style={{
            width: '100%',
            height: 'auto',
          }}
        />
        {renderDetections()}
      </div>
      {!isDetecting && <p>Detection paused for 3 seconds...</p>}
    </div>
  );
};

export default WebcamFeed;
