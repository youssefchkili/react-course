import './App.css';
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import { Contact } from './pages/Contact';
import { Navbar } from './pages/Navbar';
import { useState , createContext} from 'react';

export const AppContext = createContext();

function App() {
  const [userName, setUserName] = useState("PedroTech");

  return (
    <div className="App">
      <AppContext.Provider value={{userName, setUserName}}>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home  />}/>
            <Route path="/profile" element={<Profile />}/>
            <Route path="/contact" element={<Contact />}/>
            <Route path="*" element={<h1>404 - Not Found</h1>}/>
          </Routes>
        </Router>
      </AppContext.Provider>
    </div>
  );
}

export default App;
