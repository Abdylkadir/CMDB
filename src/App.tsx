import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { setTheme } from './app/themeSlice';
import { AppRouter } from './routes/AppRouter';

function App() {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector((state) => state.theme.current);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return <AppRouter />;
}

export default App;
