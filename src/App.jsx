import { Outlet } from 'react-router-dom';
import Navbar from './components/NavBar.jsx';

export default function App() {
  return (
    <div className="container">
      <Navbar />
      <Outlet />
    </div>
  );
}
