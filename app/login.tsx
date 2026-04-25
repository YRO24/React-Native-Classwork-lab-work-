import { useNavigation } from '@react-navigation/native';
import React, { useReducer } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useUser } from '../context/UserContext';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

interface FormState {
  email: string;
  password: string;
  errors: {
    email?: string;
    password?: string;
  };
}

type FormAction =
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_ERROR'; payload: { field: 'email' | 'password'; error: string } }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'RESET' };

const initialState: FormState = {
  email: '',
  password: '',
  errors: {}
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case 'SET_EMAIL':
      return { ...state, email: action.payload };
    case 'SET_PASSWORD':
      return { ...state, password: action.payload };
    case 'SET_ERROR':
      return {
        ...state,
        errors: { ...state.errors, [action.payload.field]: action.payload.error }
      };
    case 'CLEAR_ERRORS':
      return { ...state, errors: {} };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

const Login = () => {
  const [formState, dispatch] = useReducer(formReducer, initialState);
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const { setUsername } = useUser();
  const colors = ThemeColors[theme];

  const validateForm = () => {
    dispatch({ type: 'CLEAR_ERRORS' });
    let isValid = true;

    if (!formState.email) {
      dispatch({ type: 'SET_ERROR', payload: { field: 'email', error: 'Email is required' } });
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
      dispatch({ type: 'SET_ERROR', payload: { field: 'email', error: 'Invalid email format' } });
      isValid = false;
    }

    if (!formState.password) {
      dispatch({ type: 'SET_ERROR', payload: { field: 'password', error: 'Password is required' } });
      isValid = false;
    } else if (formState.password.length < 6) {
      dispatch({ type: 'SET_ERROR', payload: { field: 'password', error: 'Password must be at least 6 characters' } });
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = () => {
    if (validateForm()) {
      setUsername(formState.email.split('@')[0]);
      Alert.alert('Success', `Logged in as ${formState.email}`);
      dispatch({ type: 'RESET' });
      navigation.navigate('home');
    }
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', backgroundColor: colors.background }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: colors.text }}>Login</Text>

      <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8, color: colors.text }}>Email</Text>
      <TextInput
        style={[
          { borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 16, backgroundColor: colors.background, fontSize: 16, color: colors.text },
          formState.errors.email && { borderColor: colors.danger }
        ]}
        placeholder="Enter your email"
        placeholderTextColor={colors.text}
        value={formState.email}
        onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
        keyboardType="email-address"
      />
      {formState.errors.email && <Text style={{ color: colors.danger, fontSize: 14, marginBottom: 12, marginTop: -8 }}>{formState.errors.email}</Text>}

      <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 8, color: colors.text }}>Password</Text>
      <TextInput
        style={[
          { borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 16, backgroundColor: colors.background, fontSize: 16, color: colors.text },
          formState.errors.password && { borderColor: colors.danger }
        ]}
        placeholder="Enter your password"
        placeholderTextColor={colors.text}
        value={formState.password}
        onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
        secureTextEntry
      />
      {formState.errors.password && <Text style={{ color: colors.danger, fontSize: 14, marginBottom: 12, marginTop: -8 }}>{formState.errors.password}</Text>}

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
        <AnimatedButton
          onPress={handleLogin}
          title="Login"
          style={{ flex: 1, backgroundColor: 'dodgerblue', padding: 14, alignItems: 'center' }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <AnimatedButton
          onPress={handleReset}
          title="Reset"
          style={{ flex: 1, backgroundColor: 'darkgray', padding: 14, alignItems: 'center' }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
      </View>
    </View>
  );
};

export default Login;
