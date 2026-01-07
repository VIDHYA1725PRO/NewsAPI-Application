import React, { useEffect, useState } from 'react'

function TimerApp() {
    //State to store the seconds value
    const [seconds, setSeconds]=useState(0);

    //state to check whether the timer is running or not
    const [running, setRunning] =useState(false);

    //useEffect runs when running is true
    useEffect(() => {
        let timer;
        //if running is true
        if(running){
            timer = setInterval(() => {
                setSeconds(a => a + 1);

            },1000); //Each 1 seconds it will execute
        } return () => clearInterval(timer);

    }, [running]
);

  return (
    <div>
        <h2>Timer Application</h2>
        <p>0 second</p>
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>stop</button>
        <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  )
}

export default TimerApp

// - dfb7582e245b4964b8f9cf6ede6ea9b9