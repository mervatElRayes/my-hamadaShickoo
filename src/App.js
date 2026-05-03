import Home from "./pages/home";
import Html from "./pages/html";
import Css from "./pages/css";
import Javascript from "./pages/javascript";

function App() {
  return (
    <div className="App">
    
    <h1 style={{color: "red" , textAlign: "center"}}>Welcome to React Router</h1>
      <Routes>
        <Route path="/" element={<Home />}      />
        <Route path="/html" element={<Html />}      />
        <Route path="/css" element={<Css/>}      />
        <Route path="/javascript" element={<Javasript />}      />

        
      </Routes>
    </div>
  );
}

export default App;
