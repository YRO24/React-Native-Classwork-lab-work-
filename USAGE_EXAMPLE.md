import { useTheme } from '../store/hooks';

export default function MyComponent() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <View>
      <Text>Current theme: {theme}</Text>
      <Pressable onPress={() => toggleTheme()}>
        <Text>Toggle Theme</Text>
      </Pressable>
      <Pressable onPress={() => setTheme('dark')}>
        <Text>Set Dark Mode</Text>
      </Pressable>
    </View>
  );
}


import { useUser } from '../context/UserContext';

export default function MyComponent() {
  const { username, setUsername } = useUser();

  return (
    <View>
      {username ? (
        <Text>Welcome, {username}!</Text>
      ) : (
        <Text>Please log in</Text>
      )}
      <TextInput
        value={username || ''}
        onChangeText={setUsername}
        placeholder="Enter username"
      />
    </View>
  );
}


import { useTheme } from '../store/hooks';
import { useUser } from '../context/UserContext';
import { ThemeColors } from '../theme/colors';

export default function MyComponent() {
  const { theme } = useTheme();
  const { username } = useUser();
  const colors = ThemeColors[theme];

  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>
        Welcome, {username || 'Guest'}!
      </Text>
    </View>
  );
}
