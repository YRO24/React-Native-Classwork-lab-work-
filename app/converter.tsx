import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const Converter = () => {
  const [conversionType, setConversionType] = useState<'length' | 'weight' | 'temperature'>('length');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

  const conversions = {
    length: {
      name: 'Length',
      units: ['Meter', 'Kilometer', 'Centimeter', 'Mile', 'Yard', 'Foot', 'Inch'],
      toMeter: { Meter: 1, Kilometer: 1000, Centimeter: 0.01, Mile: 1609.34, Yard: 0.9144, Foot: 0.3048, Inch: 0.0254 }
    },
    weight: {
      name: 'Weight',
      units: ['Kilogram', 'Gram', 'Milligram', 'Pound', 'Ounce', 'Ton'],
      toKg: { Kilogram: 1, Gram: 0.001, Milligram: 0.000001, Pound: 0.453592, Ounce: 0.0283495, Ton: 1000 }
    },
    temperature: {
      name: 'Temperature',
      units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    }
  };

  const [fromUnit, setFromUnit] = useState(conversions[conversionType].units[0]);
  const [toUnit, setToUnit] = useState(conversions[conversionType].units[1]);

  const handleConvert = () => {
    if (!inputValue) {
      setResult('');
      return;
    }

    const value = parseFloat(inputValue);
    let convertedValue = 0;

    if (conversionType === 'length') {
      const conv = conversions.length;
      const toMeter = conv.toMeter[fromUnit as keyof typeof conv.toMeter];
      const fromMeter = conv.toMeter[toUnit as keyof typeof conv.toMeter];
      convertedValue = (value * toMeter) / fromMeter;
    } else if (conversionType === 'weight') {
      const conv = conversions.weight;
      const toKg = conv.toKg[fromUnit as keyof typeof conv.toKg];
      const fromKg = conv.toKg[toUnit as keyof typeof conv.toKg];
      convertedValue = (value * toKg) / fromKg;
    } else if (conversionType === 'temperature') {
      if (fromUnit === 'Celsius') {
        if (toUnit === 'Fahrenheit') convertedValue = (value * 9/5) + 32;
        else if (toUnit === 'Kelvin') convertedValue = value + 273.15;
        else convertedValue = value;
      } else if (fromUnit === 'Fahrenheit') {
        if (toUnit === 'Celsius') convertedValue = (value - 32) * 5/9;
        else if (toUnit === 'Kelvin') convertedValue = (value - 32) * 5/9 + 273.15;
        else convertedValue = value;
      } else if (fromUnit === 'Kelvin') {
        if (toUnit === 'Celsius') convertedValue = value - 273.15;
        else if (toUnit === 'Fahrenheit') convertedValue = (value - 273.15) * 9/5 + 32;
        else convertedValue = value;
      }
    }

    setResult(convertedValue.toFixed(4));
  };

  const handleTypeChange = (type: 'length' | 'weight' | 'temperature') => {
    setConversionType(type);
    setFromUnit(conversions[type].units[0]);
    setToUnit(conversions[type].units[1]);
    setInputValue('');
    setResult('');
  };

  const units = conversions[conversionType].units;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <Pressable onPress={() => navigation.goBack()} style={{ marginRight: 15 }}>
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>← Back</Text>
        </Pressable>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>Unit Converter</Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          {(['length', 'weight', 'temperature'] as const).map((type) => (
            <Pressable
              key={type}
              onPress={() => handleTypeChange(type)}
              style={{
                flex: 1,
                paddingVertical: 10,
                paddingHorizontal: 12,
                backgroundColor: conversionType === type ? colors.primary : colors.background,
                alignItems: 'center'
              }}
            >
              <Text style={{
                fontSize: 12,
                fontWeight: '600',
                color: conversionType === type ? 'white' : colors.text
              }}>
                {conversions[type].name}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 10 }}>From:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {units.map((unit) => (
              <Pressable
                key={unit}
                onPress={() => setFromUnit(unit)}
                style={{
                  backgroundColor: fromUnit === unit ? colors.primary : colors.background,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderWidth: 1,
                  borderColor: fromUnit === unit ? colors.primary : colors.border
                }}
              >
                <Text style={{
                  fontSize: 12,
                  color: fromUnit === unit ? 'white' : colors.text
                }}>
                  {unit}
                </Text>
              </Pressable>
            ))}
          </View>

          <TextInput
            style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
            placeholder="Enter value"
            keyboardType="decimal-pad"
            value={inputValue}
            onChangeText={(text) => {
              setInputValue(text);
              if (text) {
                handleConvert();
              } else {
                setResult('');
              }
            }}
            placeholderTextColor={colors.text}
          />
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 10 }}>To:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {units.map((unit) => (
              <Pressable
                key={unit}
                onPress={() => setToUnit(unit)}
                style={{
                  backgroundColor: toUnit === unit ? colors.primary : colors.background,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderWidth: 1,
                  borderColor: toUnit === unit ? colors.primary : colors.border
                }}
              >
                <Text style={{
                  fontSize: 12,
                  color: toUnit === unit ? 'white' : colors.text
                }}>
                  {unit}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={{ backgroundColor: colors.background, padding: 12, marginTop: 12 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.primary, textAlign: 'right' }}>{result || '0'}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};


export default Converter;
