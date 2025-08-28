import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Library, Plus, BookOpen, User } from 'lucide-react';
import '../styles/BottomNavigation.css';

const BottomNavigation = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Library, label: 'Biblioteca', path: '/library' },
    { icon: Plus, label: 'Adicionar', path: '/add', isCenter: true },
    { icon: BookOpen, label: 'Biblioteca', path: '/courses' },
    { icon: User, label: 'Perfil', path: '/profile' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bottom-navigation">
      <div className="bottom-nav-container">
        {navItems.map((item, index) => {
          const IconComponent = item.icon;
          
          if (item.isCenter) {
            return (
              <button key={index} className="bottom-nav-center-button">
                <IconComponent size={24} />
              </button>
            );
          }

          return (
            <Link
              key={index}
              to={item.path}
              className={`bottom-nav-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <IconComponent size={20} />
              <span className="bottom-nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
