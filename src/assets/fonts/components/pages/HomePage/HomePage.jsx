import React from 'react';
import Container from '../../components/ui/Container/Container';
import Card from '../../components/ui/Card/Card';
import Button from '../../components/ui/Button/Button';
import styles from './HomePage.module.css';

const HomePage = () => {
  const features = [
    { title: 'Современный дизайн', description: 'Адаптивный и стильный интерфейс', icon: '🎨' },
    { title: 'Быстрая загрузка', description: 'Оптимизирован для скорости', icon: '⚡' },
    { title: 'Гибкая настройка', description: 'Легко изменять под свои нужды', icon: '🔧' },
    { title: 'SEO-оптимизация', description: 'Правильная структура для индексации', icon: '🔍' }
  ];

  return (
    <>
      <section className={styles.hero}>
        <Container>
          <h1 className={styles.heroTitle}>Добро пожаловать на наш сайт!</h1>
          <p className={styles.heroSubtitle}>Это готовый шаблон, разработанный с использованием React</p>
          <div className={styles.heroButtons}>
            <Button variant="primary" size="large">Начать</Button>
            <Button variant="outline" size="large">Узнать больше</Button>
          </div>
        </Container>
      </section>
      
      <section className={styles.features}>
        <Container>
          <h2 className={styles.sectionTitle}>Наши преимущества</h2>
          <div className={styles.cardGrid}>
            {features.map((feature, index) => (
              <Card key={index} title={feature.title}>
                <div className={styles.cardIcon}>{feature.icon}</div>
                <p>{feature.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default HomePage;