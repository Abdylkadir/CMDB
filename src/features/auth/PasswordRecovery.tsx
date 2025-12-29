import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '@/shared/ui';
import { ROUTES } from '@/routes/routes';
import styles from './PasswordRecovery.module.css';


interface RecoveryFormData {
  email?: string;
  newPassword?: string;
  confirmPassword?: string;
}


const PasswordRecovery = () => {
  const [step, setStep] = useState<'input' | 'sent' | 'reset'>('input');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();


  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<RecoveryFormData>();


  const onSubmitEmail = async (data: RecoveryFormData) => {
    setEmail(data.email || '');
    await new Promise((resolve) => setTimeout(resolve, 500));
    setStep('sent');
    reset();
  };


  const onSubmitNewPassword = async (data: RecoveryFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // TODO: API запрос на смену пароля
    navigate(ROUTES.LOGIN);
  };


  // Шаг 1: Ввод email
  if (step === 'input') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Восстановление пароля</h1>


          <form onSubmit={handleSubmit(onSubmitEmail)} className={styles.form}>
            <Input
              type="email"
              placeholder="Введите свою почту"
              fullWidth
              error={errors.email?.message}
              {...register('email', {
                required: 'Введите email',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Неверный формат email',
                },
              })}
            />


            <div className={styles.buttonRow}>
              <div></div>
              <Button type="submit" variant="primary" className={styles.submitButton}>
                Отправить
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }


  // Шаг 2: Подтверждение отправки
  if (step === 'sent') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Восстановление пароля</h1>


          <div className={styles.messageBox}>
            <p className={styles.messageText}>
              На вашу почту была отправлена инструкция для восстановления пароля
            </p>
          </div>


          {/* Временная кнопка для тестирования перехода к смене пароля */}
          <div className={styles.buttonRow} style={{ marginTop: '20px' }}>
            <Link to={ROUTES.LOGIN} className={styles.backLink}>
              Вернуться к входу
            </Link>
            <Button variant="primary" className={styles.submitButton} onClick={() => setStep('reset')}>
              Далее (тест)
            </Button>
          </div>
        </div>
      </div>
    );
  }


  // Шаг 3: Установка нового пароля
  const newPassword = watch('newPassword');


  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Восстановление пароля</h1>


        <form onSubmit={handleSubmit(onSubmitNewPassword)} className={styles.form}>
          <div className={styles.inputGroup}>
            <Input
              type="password"
              placeholder="Введите новый пароль"
              fullWidth
              error={errors.newPassword?.message}
              {...register('newPassword', {
                required: 'Введите пароль',
                minLength: { value: 6, message: 'Минимум 6 символов' },
              })}
            />


            <Input
              type="password"
              placeholder="Повторите новый пароль"
              fullWidth
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: 'Повторите пароль',
                validate: (value) =>
                  value === newPassword || 'Пароли не совпадают',
              })}
            />
          </div>


          <div className={styles.buttonRow}>
            <div></div>
            <Button type="submit" variant="primary" className={styles.submitButton}>
              Сохранить
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};


export default PasswordRecovery;
