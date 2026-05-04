import React from "react";
import Sidebar from "./components/Sidebar";

const App = () => {
  return (
    <div>
      <Sidebar />
      <div className="content">
        <h1>React Sidebar Menu</h1>
      </div>
    </div>
  );
};

export default App;