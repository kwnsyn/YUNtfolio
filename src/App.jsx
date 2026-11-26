import React, { useState } from "react";
import BootSequence from "./features/boot/BootSequence.jsx";
import Desktop from "./features/desktop/Desktop.jsx";

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  return bootComplete ? <Desktop /> : <BootSequence onComplete={() => setBootComplete(true)} />;
}

export default App;
