import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🚀</span>
          <span className={styles.logoText}>ReactTemplate</span>
        </Link>

        <nav className={styles.desktopNav}>
          <Link to="/" className={styles.navLink}>Главная</Link>
          <Link to="/about" className={styles.navLink}>О нас</Link>
          <Link to="/services" className={styles.navLink}>Услуги</Link>
          <Link to="/contacts" className={styles.navLink}>Контакты</Link>
        </nav>

        <button 
          className={`${styles.burgerButton} ${isMenuOpen ? styles.open : ''}`} 
          onClick={toggleMenu} 
          aria-label="Меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
          <Link to="/" className={styles.mobileNavLink} onClick={toggleMenu}>Главная</Link>
          <Link to="/about" className={styles.mobileNavLink} onClick={toggleMenu}>О нас</Link>
          <Link to="/services" className={styles.mobileNavLink} onClick={toggleMenu}>Услуги</Link>
          <Link to="/contacts" className={styles.mobileNavLink} onClick={toggleMenu}>Контакты</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;