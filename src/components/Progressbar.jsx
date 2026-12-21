import { useState, useEffect } from "react";
const TIMMER = 3000;
function Progressbar({timer}) {
  const [remainingTime, setRemainingTime] = useState(timer);
  useEffect(() => {
    const Interval = setInterval(() => {
      setRemainingTime((prevtime) => prevtime - 10);
    }, 10);
    return () => {
      clearInterval(Interval);
    };
  }, []);
  return <div><progress value={remainingTime} max={timer}/></div>;
}

export default Progressbar;
