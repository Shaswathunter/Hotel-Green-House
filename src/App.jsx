import { Outlet } from "react-router-dom";
import useLenis from "../hooks/useLenis";

const App = () => {
  useLenis();

  return <Outlet />;
};

export default App;