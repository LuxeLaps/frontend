import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import Navbar from './components/Navbar';
import WebcamPage from './components/WebcamPage';
import DashboardPage from './components/DashboardPage';
import About from './components/About';
import Blog from './components/Blog';

const API_URL = 'http://localhost:5001';
const MOCK_API_KEY = 'eco-hackathon-2025-key'; // Mock API Key

function App() {
  const [appState, setAppState] = useState({
    binLevels: { Plastic: 0, Organic: 0, Paper: 0 },
    userEcoTokens: 0,
    auditTrail: [],
  });
  const [lastReward, setLastReward] = useState(0);
  const [lastItem, setLastItem] = useState(null);

  useEffect(() => {
    const fetchInitialState = async () => {
      try {
        const response = await axios.get(`${API_URL}/state`);
        setAppState(response.data);
      } catch (error) {
        console.error("Error fetching initial state:", error);
      }
    };
    fetchInitialState();
  }, []);

  const handleDetection = async (item) => {
    // Simulate API Key validation
    if (MOCK_API_KEY !== 'eco-hackathon-2025-key') {
      console.error("Invalid API Key! Waste recognition service not available.");
      return;
    }

    try {
      // Expanded mapping from detected class to waste category
      let itemType;
      const detectedClass = item.class.toLowerCase();

      const plasticItems = ['bottle', 'cup', 'fork', 'knife', 'spoon', 'bowl'];
      // Note: The COCO-SSD model is limited for paper items. 'book' is the best available proxy.
      const paperItems = ['book'];
      const organicItems = ['apple', 'banana', 'orange', 'broccoli', 'carrot'];

      if (plasticItems.includes(detectedClass)) {
        itemType = 'Plastic';
      } else if (paperItems.includes(detectedClass)) {
        itemType = 'Paper';
      } else if (organicItems.includes(detectedClass)) {
        itemType = 'Organic';
      } else {
        console.log(`Uncategorized item detected: ${detectedClass}`);
        return; // Don't log uncategorized items
      }

      const response = await axios.post(`${API_URL}/log_waste`, {
        itemType,
        weight: Math.random() * 2, // Simulate weight
      });

      const { binLevels, userEcoTokens, reward } = response.data;
      
      // Fetch the full audit trail again to get the latest record
      const stateResponse = await axios.get(`${API_URL}/state`);

      setAppState({
        binLevels,
        userEcoTokens,
        auditTrail: stateResponse.data.auditTrail,
      });
      setLastReward(reward);
      setLastItem(itemType);

    } catch (error) {
      console.error("Error logging waste:", error);
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="App-main">
          <Routes>
            <Route path="/webcam" element={<WebcamPage onDetection={handleDetection} />} />
            <Route path="/dashboard" element={<DashboardPage appState={appState} lastReward={lastReward} lastItem={lastItem} />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/" element={
              <div className="home-container">
                <h1>Welcome to Eco-Chain Vision</h1>
                <p>AI-Powered Waste Segregation & Smart Logistics with Web3 Incentives</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
