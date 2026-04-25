import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(result.toString());
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return current === 0 ? 0 : prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = calculate(previousValue, parseFloat(display), operation);
      setDisplay(result.toString());
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setNewNumber(false);
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <AnimatedButton
          onPress={() => navigation.goBack()}
          title="← Back"
          style={{ marginRight: 15 }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>Calculator</Text>
      </View>

      <View style={{ backgroundColor: colors.background, margin: 20, padding: 20, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
        <Text style={{ fontSize: 48, fontWeight: 'bold', color: colors.text, textAlign: 'right' }}>{display}</Text>
      </View>

      <View style={{ flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 10 }}>
        <AnimatedButton
          onPress={handleClear}
          title="C"
          style={{ flex: 1, backgroundColor: colors.danger, padding: 20, alignItems: 'center', shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}
          textStyle={{ fontSize: 20, fontWeight: '600', color: 'white' }}
        />
        <AnimatedButton
          onPress={handleBackspace}
          title="BS"
          style={{ flex: 1, backgroundColor: colors.danger, padding: 20, alignItems: 'center', shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}
          textStyle={{ fontSize: 20, fontWeight: '600', color: 'white' }}
        />
      </View>

      <ScrollView style={{ paddingHorizontal: 20, paddingBottom: 30, flex: 1 }}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={{ flexDirection: 'row', marginBottom: 10, gap: 10 }}>
            {row.map((btn) => (
              <AnimatedButton
                key={btn}
                onPress={() => {
                  if (btn === '=') handleEquals();
                  else if (btn === '.') handleDecimal();
                  else if (['+', '-', '*', '/'].includes(btn)) handleOperation(btn);
                  else handleNumber(btn);
                }}
                title={btn}
                style={{
                  flex: 1,
                  backgroundColor: ['+', '-', '*', '/'].includes(btn) ? colors.primary : (btn === '=' ? colors.secondary : colors.background),
                  padding: 20,
                  alignItems: 'center',
                  shadowColor: 'black',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}
                textStyle={{ fontSize: 20, fontWeight: '600', color: ['+', '-', '*', '/'].includes(btn) || btn === '=' ? 'white' : colors.text }}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Calculator;
