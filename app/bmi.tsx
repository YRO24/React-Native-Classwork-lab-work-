import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const BMICalculator = () => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [bmi, setBMI] = useState<number | null>(null);
  const [category, setCategory] = useState('');
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

  const calculateBMI = () => {
    let w = parseFloat(weight);
    let h = 0;

    if (unit === 'metric') {
      h = parseFloat(height) / 100;
    } else {
      h = parseFloat(height) + parseFloat(heightCm || '0') / 12;
      w = w * 0.453592; // Convert lbs to kg
      h = h * 0.3048; // Convert feet to meters
    }

    if (w > 0 && h > 0) {
      const bmiValue = w / (h * h);
      setBMI(bmiValue);

      if (bmiValue < 18.5) setCategory('Underweight');
      else if (bmiValue < 25) setCategory('Normal weight');
      else if (bmiValue < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  const handleCalculate = () => {
    calculateBMI();
  };

  const handleClear = () => {
    setWeight('');
    setHeight('');
    setHeightCm('');
    setBMI(null);
    setCategory('');
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Underweight':
        return { backgroundColor: 'dodgerblue' };
      case 'Normal weight':
        return { backgroundColor: 'seagreen' };
      case 'Overweight':
        return { backgroundColor: 'orange' };
      case 'Obese':
        return { backgroundColor: 'tomato' };
      default:
        return { backgroundColor: 'darkgray' };
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <AnimatedButton
          onPress={() => navigation.goBack()}
          title="← Back"
          style={{ marginRight: 15 }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>BMI Calculator</Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          {(['metric', 'imperial'] as const).map((u) => (
            <AnimatedButton
              key={u}
              onPress={() => {
                setUnit(u);
                handleClear();
              }}
              title={u === 'metric' ? 'Metric' : 'Imperial'}
              style={{
                flex: 1,
                paddingVertical: 10,
                backgroundColor: unit === u ? colors.primary : colors.background,
                alignItems: 'center'
              }}
              textStyle={{
                fontSize: 14,
                fontWeight: '600',
                color: unit === u ? 'white' : colors.text
              }}
            />
          ))}
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 10 }}>Weight{unit === 'metric' ? ' (kg)' : ' (lbs)'}</Text>
          <TextInput
            style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
            placeholder="Enter weight"
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
            placeholderTextColor={colors.text}
          />
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 10 }}>Height</Text>
          {unit === 'metric' ? (
            <>
              <TextInput
                style={{ borderWidth: 1, borderColor: 'lightgray', paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: 'darkslategray' }}
                placeholder="Enter height (cm)"
                keyboardType="decimal-pad"
                value={height}
                onChangeText={setHeight}
                placeholderTextColor={colors.text}
              />
            </>
          ) : (
            <>
              <TextInput
                style={{ borderWidth: 1, borderColor: 'lightgray', paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: 'darkslategray' }}
                placeholder="Feet"
                keyboardType="decimal-pad"
                value={height}
                onChangeText={setHeight}
                placeholderTextColor="gray"
              />
              <TextInput
                style={{ marginTop: 10, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
                placeholder="Inches"
                keyboardType="decimal-pad"
                value={heightCm}
                onChangeText={setHeightCm}
                placeholderTextColor={colors.text}
              />
            </>
          )}
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <AnimatedButton
            onPress={handleCalculate}
            title="Calculate"
            style={{ flex: 1, backgroundColor: colors.secondary, paddingVertical: 14, alignItems: 'center' }}
            textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
          />
          <AnimatedButton
            onPress={handleClear}
            title="Clear"
            style={{ flex: 1, backgroundColor: colors.danger, paddingVertical: 14, alignItems: 'center' }}
            textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
          />
        </View>

        {bmi !== null && (
          <View style={{ backgroundColor: colors.background, padding: 20, marginTop: 20, alignItems: 'center', shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Text style={{ fontSize: 16, color: colors.text, marginBottom: 10 }}>Your BMI</Text>
            <Text style={{ fontSize: 48, fontWeight: 'bold', color: colors.primary, marginBottom: 10 }}>{bmi.toFixed(1)}</Text>
            <View style={[{ paddingVertical: 10, paddingHorizontal: 20, marginBottom: 16 }, getCategoryColor(category)]}>
              <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>{category}</Text>
            </View>
            <View style={{ backgroundColor: colors.background, padding: 12, width: '100%', borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ fontSize: 12, color: colors.text, marginVertical: 4 }}>• Underweight: &lt; 18.5</Text>
              <Text style={{ fontSize: 12, color: colors.text, marginVertical: 4 }}>• Normal: 18.5 - 24.9</Text>
              <Text style={{ fontSize: 12, color: colors.text, marginVertical: 4 }}>• Overweight: 25 - 29.9</Text>
              <Text style={{ fontSize: 12, color: colors.text, marginVertical: 4 }}>• Obese: ≥ 30</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default BMICalculator;
