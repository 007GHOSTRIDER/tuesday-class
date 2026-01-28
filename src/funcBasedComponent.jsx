import React, {useState, useEffect} from 'react';

function CountdownTimerFunc({ countFrom = 10 }) {
    const [count, setCount] = useState(countFrom);

    useEffect(() => {
        console.log("USE EFFECT")
        const interval = setInterval(() => {
            setCount(count - 1);
            }, 1000);
        if (count<=0) {
            clearInterval(interval)
        }

        return () => clearInterval(interval);
        }, [count]);

    console.log("RENDRING")
    
    return <div style={{fontSize: '36px', marginLeft: '100px'}}>{count}</div>;
}

export default CountdownTimerFunc