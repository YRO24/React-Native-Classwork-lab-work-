import { useRouter } from 'expo-router';
import React, { useReducer } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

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
  const router = useRouter();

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
      Alert.alert('Success', `Logged in as ${formState.email}`);
      dispatch({ type: 'RESET' });
      router.push('/home');
    }
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={[styles.input, formState.errors.email && styles.inputError]}
        placeholder="Enter your email"
        placeholderTextColor="#999"
        value={formState.email}
        onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
        keyboardType="email-address"
      />
      {formState.errors.email && <Text style={styles.errorText}>{formState.errors.email}</Text>}

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={[styles.input, formState.errors.password && styles.inputError]}
        placeholder="Enter your password"
        placeholderTextColor="#999"
        value={formState.password}
        onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
        secureTextEntry
      />
      {formState.errors.password && <Text style={styles.errorText}>{formState.errors.password}</Text>}

      <View style={styles.buttonContainer}>
        <Pressable style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>
        <Pressable style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333'
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 16,
    borderRadius: 0,
    backgroundColor: '#fff',
    fontSize: 16
  },
  inputError: {
    borderColor: '#ff6b6b'
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 14,
    marginBottom: 12,
    marginTop: -8
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 0,
    alignItems: 'center'
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#666',
    padding: 14,
    borderRadius: 0,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});

export default Login;
