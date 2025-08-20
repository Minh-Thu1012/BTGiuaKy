import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-item logo">Anonime</div>

      <div className="header-item nav-item">Home</div>

      <div className="header-item nav-item">List Anime</div>

      <div className="header-item search">
        <input type="text" placeholder="Search anime or movie" />
      </div>
    </header>
  );
}

export default Header;
