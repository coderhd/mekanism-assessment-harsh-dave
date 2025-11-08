import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState<number>(0);
  const [timeLapsed, setTimeLapsed] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [disable, setDisable] = useState<boolean>(false);

  let timeout: number | undefined;

  const handleTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tm = parseInt(e.target.value);
    setTime(tm);
  }

  const startTimer = () => {
    setDisable(true);
    updateTime();
  };

  const updateTime = () => {
    const currentProgress = timeLapsed + 1;
    const prg = Math.floor(currentProgress * 100 / time);
    timeout = setTimeout(() => {
      if (prg > 100) {
        setDisable(false);
        setTimeLapsed(0);
        setProgress(0);
        clearTimeout(timeout);
      } else {
        setTimeLapsed(currentProgress);
        setProgress(prg);
      }
    }, 1000);
  }

  useEffect(() => {
    const bar: HTMLElement | null = document.getElementById('timer-progress-bar');
    if (bar) {
      bar.style.width = `${progress}%`;
      bar.style.backgroundColor = 'lightblue';
    }
    if (disable) updateTime();
  }, [progress]);

  return (
    <div className='container'>
      <h1>Timer App</h1>
      <div className='time-input-container'>
        <input type='number' value={time} onChange={(e) => handleTime(e)} className='time-input' disabled={disable} />
        <button className='start-button' onClick={startTimer} disabled={disable}>Start</button>
      </div>
      <div id='timer-progress-bar-container'>
        {progress > 0 &&
          <div id='timer-progress-bar'>
            <span className='progress-percentage'>{progress}%</span>
          </div>}
      </div>
    </div>
  )
}

export default App
