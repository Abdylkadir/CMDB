import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '@/app/hooks';
import { loginSuccess, setLoading } from './authSlice';
import { Button, Input } from '@/shared/ui';
import { ROUTES } from '@/routes/routes';
import styles from './Login.module.css';

interface LoginFormData {
  login: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    try {
      dispatch(setLoading(true));
      setError('');

      await new Promise((resolve) => setTimeout(resolve, 500));

      dispatch(
        loginSuccess({
          user: {
            id: '1',
            email: data.login,
            firstName: 'Галина',
            lastName: 'Евглевская',
            middleName: 'А.',
            role: 'admin',
          },
          token: 'test-token-' + Date.now(),
        })
      );

      navigate('/');
    } catch (err) {
      setError('Неверный логин или пароль');
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Вход в систему</h1>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.inputGroup}>
            <Input
              placeholder="Логин"
              fullWidth
              error={errors.login?.message}
              {...register('login', {
                required: 'Введите логин',
              })}
            />

            <Input
              type="password"
              placeholder="Пароль"
              fullWidth
              error={errors.password?.message}
              {...register('password', {
                required: 'Введите пароль',
              })}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.buttonRow}>
            <Link to={ROUTES.PASSWORD_RECOVERY} className={styles.forgotPassword}>
              Забыли пароль?
            </Link>
            
            <Button 
              type="submit" 
              variant="primary" 
              size="medium"
              className={styles.loginButton}
            >
              Войти
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
