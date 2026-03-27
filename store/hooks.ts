import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './store';
import { setTheme, toggleTheme, type Theme } from './themeSlice';

export const useTheme = () => {
  const theme = useSelector((state: RootState) => state.theme.mode);
  const dispatch = useDispatch<AppDispatch>();

  return {
    theme,
    setTheme: (mode: Theme) => dispatch(setTheme(mode)),
    toggleTheme: () => dispatch(toggleTheme()),
  };
};
