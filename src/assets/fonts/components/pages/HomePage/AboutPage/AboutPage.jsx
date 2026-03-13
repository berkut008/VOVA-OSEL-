import React from 'react';
import Container from '../../components/ui/Container/Container';
import styles from './AboutPage.module.css';

const AboutPage = () => {
  return (
    <Container>
      <div className={styles.about}>
        <h1 className={styles.title}>О нас</h1>
        <div className={styles.content}>
          <p>Мы — команда профессионалов, создающих современные веб-решения.</p>
          <p>Наш шаблон разработан с использованием передовых технологий и лучших практик разработки.</p>
        </div>
      </div>
    </Container>
  );
};

export default AboutPage;