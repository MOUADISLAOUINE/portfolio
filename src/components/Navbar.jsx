import { Home, BookOpenText, Briefcase, ClipboardClock, Mail } from 'lucide-react';
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-link" data-text="Home">
          <Home size={28} strokeWidth={1.2} />
        </a>
        <a href="#skills" className="nav-link" data-text="Skills">
          <BookOpenText size={28} strokeWidth={1.2} />
        </a>
        <a href="#work" className="nav-link" data-text="Work">
          <Briefcase size={28} strokeWidth={1.2} />
        </a>
        <a href="#experience" className="nav-link" data-text="Experience">
          <ClipboardClock size={28} strokeWidth={1.2} />
        </a>
        <a href="#contact" className="nav-link" data-text="Contact">
          <Mail size={28} strokeWidth={1.2} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;



