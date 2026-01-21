import React, {useState, useEffect} from 'react';

export default function CountdownTimerFunc({ countFrom = 10 }) {
  const [count, setCount] = useState(countFrom);
  
  useEffect(() => {
    console.log("USE EFFECT!!")
    const interval = setInterval(() => {
      setCount(count - 1);
    }, 500);
    if (count <= 0) {
      clearInterval(interval)
    }
    return () => clearInterval(interval);
  }, [count]);

  console.log("RENDER!!!")
  
  
  return <div style={{ fontSize: '36px', marginLeft: '30px' }}>{count}</div>;
  }