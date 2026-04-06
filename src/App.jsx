import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import InvoiceBuilder from "./InvoiceBuilder";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/builder" element={<InvoiceBuilder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
