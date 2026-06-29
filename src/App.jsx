import { useState } from 'react'
import './App.css'
import PitchInput from "./components/PitchInput/PitchInput";
import PitchResult from "./components/PitchResult/PitchResult";

function App() {
  const [pitch, setPitch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="App">
      <div className={`main-center-container ${submitted ? "shift-up": ""}`}>
        <PitchInput setPitch={setPitch} setSubmitted={setSubmitted} />
        <PitchResult pitch={pitch} submitted={submitted} />
      </div>
    </div>
  )
}

export default App;
