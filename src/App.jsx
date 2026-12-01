import React from "react";
import Home from "./Pages/Home.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

function App() {
  return (
    <LanguageProvider>
      <div>
        <Home />
      </div>
    </LanguageProvider>
  );
}

export default App;
