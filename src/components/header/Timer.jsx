import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

const Timer = () => {
  const [triggerCount, setTriggerCount] = useState(0);
  const timerRef = useRef(null);

  // Function to handle timer trigger
  const handleTimerTrigger = useCallback(async () => {
    const triggerTime = new Date().toISOString();
    
    // Console log only (no UI)
    console.log(`🔔 Timer Triggered! Count: ${triggerCount + 1}`);
    console.log(`🕐 Time: ${triggerTime}`);
    console.log(`⏱️ 2 minutes elapsed`);

    // Send trigger to backend
    try {
      const response = await axios.post('https://wrenchwisefinal.onrender.com//api/timer/trigger', {
        triggerCount: triggerCount + 1,
        triggerTime: triggerTime
      });
      console.log('✅ Backend response:', response.data);
    } catch (error) {
      console.error('❌ Error sending to backend:', error);
    }

    // Update count
    setTriggerCount(prev => prev + 1);
  }, [triggerCount]);

  // Auto-start timer when component mounts
  useEffect(() => {
    console.log('⏰ Timer Service Started - Running every 2 minutes');
    
    // Start the timer immediately
    timerRef.current = setInterval(() => {
      handleTimerTrigger();
    }, 120000); // 2 minutes = 120000 milliseconds (2 * 60 * 1000)

    // Cleanup on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        console.log('⏹️ Timer Service Stopped');
      }
    };
  }, [handleTimerTrigger]); // Only run once on mount

  // This component doesn't render anything
  return null;
};

export default Timer;