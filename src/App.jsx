import { Routes, Route } from "react-router-dom";
import Index from "./components/index";
import Rabbit from "./components/rabbit";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/rabbit" element={<Rabbit />} />
    </Routes>
  );
}

export default App;