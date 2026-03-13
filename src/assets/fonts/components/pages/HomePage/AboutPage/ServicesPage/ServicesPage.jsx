import React from 'react';
import Container from '../../components/ui/Container/Container';
import Card from '../../components/ui/Card/Card';
import Button from '../../components/ui/Button/Button';
import styles from './ServicesPage.module.css';

const ServicesPage = () => {
  const services = [
    { title: 'Веб-разработка', description: 'Создание современных сайтов и приложений', icon: '💻' },
    { title: 'Дизайн', description: 'Разработка уникального дизайна', icon: '🎨' },
    { title: 'SEO', description: 'Продвижение в поисковых системах', icon: '🚀' },
    { title: 'Поддержка', description: 'Техническая поддержка проектов', icon: '⚙️' }
  ];

  return (
    <Container>
      <h1 className={styles.title}>Наши услуги</h1>
      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <Card key={index} title={service.title}>
            <div className={styles.serviceIcon}>{service.icon}</div>
            <p>{service.description}</p>
            <Button variant="primary" size="small">Подробнее</Button>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default ServicesPage;