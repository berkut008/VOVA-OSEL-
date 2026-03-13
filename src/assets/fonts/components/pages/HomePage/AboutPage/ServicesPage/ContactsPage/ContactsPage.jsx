import React, { useState } from 'react';
import Container from '../../components/ui/Container/Container';
import Button from '../../components/ui/Button/Button';
import Input from '../../components/ui/Input/Input';
import styles from './ContactsPage.module.css';

const ContactsPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
    if (!formData.email.trim()) newErrors.email = 'Email обязателен';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Введите корректный email';
    if (!formData.message.trim()) newErrors.message = 'Сообщение обязательно';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', formData);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitSuccess(false), 3000);
    setIsSubmitting(false);
  };

  return (
    <Container>
      <h1 className={styles.pageTitle}>Контакты</h1>
      
      <div className={styles.contactsGrid}>
        <div className={styles.formSection}>
          <h2 className={styles.sectionTitle}>Напишите нам</h2>
          
          {submitSuccess && (
            <div className={styles.successMessage}>
              Сообщение успешно отправлено!
            </div>
          )}
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <Input
              label="Имя"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Введите ваше имя"
              required
            />
            
            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="example@mail.com"
              required
            />
            
            <Input
              label="Сообщение"
              name="message"
              value={formData.message}
              onChange={handleChange}
              error={errors.message}
              placeholder="Введите ваше сообщение..."
              multiline
              rows={5}
              required
            />
            
            <Button 
              type="submit" 
              variant="primary" 
              size="large"
              disabled={isSubmitting}
              fullWidth
            >
              {isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
            </Button>
          </form>
        </div>
        
        <div className={styles.infoSection}>
          <h2 className={styles.sectionTitle}>Контактная информация</h2>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>📍</div>
            <div>
              <h3>Адрес</h3>
              <p>г. Ростов-на-Дону, ул. Ленина, д. 1</p>
            </div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>📞</div>
            <div>
              <h3>Телефон</h3>
              <p>+7 (999) 123-45-67</p>
            </div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>✉️</div>
            <div>
              <h3>Email</h3>
              <p>info@example.com</p>
            </div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>🕒</div>
            <div>
              <h3>Режим работы</h3>
              <p>Пн-Пт: 9:00 - 18:00</p>
              <p>Сб-Вс: выходной</p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ContactsPage;