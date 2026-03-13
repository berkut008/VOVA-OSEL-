import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <h3 className={styles.title}>ReactTemplate</h3>
            <p className={styles.text}>Готовый шаблон для вашего сайта</p>
          </div>
          <div>
            <h4 className={styles.subtitle}>Навигация</h4>
            <ul className={styles.list}>
              <li><Link to="/" className={styles.link}>Главная</Link></li>
              <li><Link to="/about" className={styles.link}>О нас</Link></li>
              <li><Link to="/services" className={styles.link}>Услуги</Link></li>
              <li><Link to="/contacts" className={styles.link}>Контакты</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.subtitle}>Контакты</h4>
            <ul className={styles.list}>
              <li>📞 +7 (999) 123-45-67</li>
              <li>✉️ info@example.com</li>
              <li>📍 г. Ростов-на-Дону</li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; 2026 ReactTemplate. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;