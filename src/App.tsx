import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";
import TwimmoLanding from "./page/TwimmoLanding.tsx";
import PricingPage from "./page/PricingPage.tsx";
import ContactPage from "./page/ContactPage.tsx";
import ForumTwimmo from "./page/ForumTwiimmo"

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<TwimmoLanding />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/forum" element={<ForumTwimmo />} />
            </Routes>
        </Router>
    );
}

export default App;
