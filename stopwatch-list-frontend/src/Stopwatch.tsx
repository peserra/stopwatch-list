import { useState, useEffect } from "react"

interface IStopwatchProps {
    name: string,
}

function Stopwatch({ name }: IStopwatchProps) {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        let interval: number | undefined;
        if (running) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 10);
            }, 10);
        }  
        return () => clearInterval(interval);
    }, [running]);
    
    return (
        <div className="stopwatch">
            <p>{name}</p>
            <div className="stopwatch-time">
                <span>{("0" + Math.floor((time / 3600000) % 24)).slice(-2)}:</span>
                <span>{("0" + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
                <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
                <span>{("0" + ((time / 10) % 100)).slice(-2)}</span>
            </div>
            <div>
                {running ? 
                    (<button onClick={() => setRunning(false)}>Stop</button>) :
                    (<button onClick={() => setRunning(true)}>Start</button>)
                }
                <button onClick={() => setTime(0)}>Reset</button>                
            </div>
        </div>
    )
}
export default Stopwatch