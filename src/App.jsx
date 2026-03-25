import { useState, createContext } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import User from "./User";
import User1 from "./User1";
export const AppContext = createContext();
import "./App.css";
function App() {
  const [user, setUser] = useState({ name: "", isLoggedIn: false });
  return (
    <AppContext.Provider value={{ user, setUser }}>
      <div style={{ backgroundColor: "teal",padding:"10px" }}>
         <h1>App Component</h1>
        {user.name}
        <User />
        <User1 />
      </div>
    </AppContext.Provider>
  );
}

export default App;