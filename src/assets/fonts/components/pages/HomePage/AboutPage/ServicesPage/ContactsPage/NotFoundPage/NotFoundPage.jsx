import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../../components/ui/Container/Container';
import Button from '../../components/ui/Button/Button';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  return (
    <Container>
      <div className={styles.notFound}>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Страница не найдена</h2>
        <p className={styles.text}>
          К сожалению, запрашиваемая страница не существует или была перемещена.
        </p>
        <Link to="/">
          <Button variant="primary" size="large">Вернуться на главную</Button>
        </Link>
      </div>
    </Container>
  );
};

export default NotFoundPage;