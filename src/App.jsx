import { Routes, Route } from "react-router-dom";
import Index from "./components/Index";
import Rabbit from "./components/Rabbit";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/rabbit" element={<Rabbit />} />
    </Routes>
  );
}

export default App;