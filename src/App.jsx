import React, { useState } from "react";
import BootSequence from "./features/boot/BootSequence.jsx";
import DesktopPlaceholder from "./features/desktop/DesktopPlaceholder.jsx";

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  return bootComplete ? <DesktopPlaceholder /> : <BootSequence onComplete={() => setBootComplete(true)} />;
}

export default App;
