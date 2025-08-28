import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Navbar.css';
import { 
  Home, 
  Library, 
  User, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Biblioteca', href: '/library', icon: Library },
  ];

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <Link to="/dashboard" className="navbar-logo">
            <div className="navbar-logo-icon">
              <span>V</span>
            </div>
            <span className="navbar-logo-text">Victus</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-desktop">
            {navigation.map((item) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`navbar-nav-item ${
                    isActiveRoute(item.href) ? 'active' : ''
                  }`}
                >
                  <IconComponent size={16} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="navbar-user-menu">
            <div className="navbar-user-info">
              <div className="navbar-user-details">
                <div className="navbar-user-name">{user?.name || 'Usuário Teste'}</div>
                <div className="navbar-user-role">Desenvolvedor</div>
              </div>
              <div className="navbar-user-avatar">
                <User size={16} />
              </div>
            </div>
            <button
              onClick={logout}
              className="navbar-logout-button"
            >
              <LogOut size={16} />
              Sair
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="navbar-mobile-toggle"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <>
            <div className={`navbar-mobile-overlay ${isMobileMenuOpen ? 'open' : ''}`} 
                 onClick={() => setIsMobileMenuOpen(false)} />
            <div className={`navbar-mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
              <div className="navbar-mobile-header">
                <div className="navbar-logo">
                  <div className="navbar-logo-icon">
                    <span>V</span>
                  </div>
                  <span className="navbar-logo-text">Victus</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="navbar-mobile-close"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="navbar-mobile-nav">
                {navigation.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`navbar-mobile-nav-item ${
                        isActiveRoute(item.href) ? 'active' : ''
                      }`}
                    >
                      <IconComponent size={18} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
              
              <div className="navbar-mobile-user">
                <div className="navbar-mobile-user-info">
                  <div className="navbar-user-avatar">
                    <User size={16} />
                  </div>
                  <div className="navbar-mobile-user-details">
                    <div className="navbar-mobile-user-name">{user?.name || 'Usuário Teste'}</div>
                    <div className="navbar-mobile-user-role">Desenvolvedor</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="navbar-mobile-logout"
                >
                  <LogOut size={18} />
                  Sair
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
