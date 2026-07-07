import {Link} from 'react-router-dom'
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Arabic App</div>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/lessons">Lessons</Link>
        <Link to="/practicing">Practicing</Link>
      </div>
    </nav>
  );
}

export default Navbar;
    
    
   