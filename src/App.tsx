import Home from "./page/Home";
import IssueCnoacPage from "./page/IssueCnoacPage";
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cnoac" element={<IssueCnoacPage />} />
    </Routes>
  );
}

export default App;
