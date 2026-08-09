import './App.css'
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import Alert from './components/Alert';
import About from './components/About';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
function App() {
  const [mode, setMode] = useState("light");
  const [btnText, setBtnText] = useState("Enable Dark Mode");
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
    msg: message,
  type: type
  })
  setTimeout(() => {
    setAlert(null);
  }, 1500);
}

  const togglemode = () => {
    if (mode === "dark") {
     setMode("light");
      setBtnText("Enable Dark Mode");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    } else {
      setMode("dark");
      setBtnText("Enable Light Mode");
      document.body.style.backgroundColor = "grey";
      showAlert("Dark mode has been enabled", "success");
    }
  };
  return (
    <BrowserRouter>
    < Navbar title="TextUtils" mode={mode} toggleMode={togglemode} btnText={btnText}/>
   <Alert alert={alert} />
   <div className="container">
      
      <Routes>
        <Route path="/about" element={<About />} />
       
        <Route path="/" element={<TextForm title="Enter the text to analyze" mode={mode} showAlert={showAlert} />} />
      </Routes>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
