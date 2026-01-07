import logo from './logo.svg';
import './App.css';
//import TimerApp from './components/TimerApp';
import { useState } from 'react';
import News from './components/News';
import TimerApp from './components/TimerApp';

function App() {
  // create a state to store the selected category
  const [category, setCategory] = useState("general") 
  return (
    <div className="App">
      
      <h1>News Application</h1><br />
      
      {/* Buttons to change the category */}
      <button onClick={() => setCategory("general")} style={{ marginRight: "10px" }}>General</button> 
      <button onClick={() => setCategory("technology")} style={{ marginRight: "10px" }}>Technology</button>
      <button onClick={() => setCategory("sports")} style={{ marginRight: "10px" }}>Sports</button>
      <button onClick={() => setCategory("science")} style={{ marginRight: "10px" }}>Science</button>
      <button onClick={() => setCategory("health")} style={{ marginRight: "10px" }}>Health</button>
      <button onClick={() => setCategory("entertainment")} style={{ marginRight: "10px" }}>Entertainment</button>
      <button onClick={() => setCategory("business")} style={{ marginRight: "10px" }}>Business</button>
      {/* passing the category to news */}
      <News category={category} />
      {/* <TimerApp /> */}
    </div>
    
  );
}

export default App;
