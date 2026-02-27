import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const Converter = () => {
  const [conversionType, setConversionType] = useState<'length' | 'weight' | 'temperature'>('length');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');
  const router = useRouter();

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
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Unit Converter</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.typeButtons}>
          {(['length', 'weight', 'temperature'] as const).map((type) => (
            <Pressable
              key={type}
              onPress={() => handleTypeChange(type)}
              style={[
                styles.typeBtn,
                conversionType === type && styles.typeBtnActive
              ]}
            >
              <Text style={[
                styles.typeBtnText,
                conversionType === type && styles.typeBtnTextActive
              ]}>
                {conversions[type].name}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>From:</Text>
          <View style={styles.unitButtons}>
            {units.map((unit) => (
              <Pressable
                key={unit}
                onPress={() => setFromUnit(unit)}
                style={[
                  styles.unitBtn,
                  fromUnit === unit && styles.unitBtnActive
                ]}
              >
                <Text style={[
                  styles.unitBtnText,
                  fromUnit === unit && styles.unitBtnTextActive
                ]}>
                  {unit}
                </Text>
              </Pressable>
            ))}
          </View>

          <TextInput
            style={styles.input}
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
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>To:</Text>
          <View style={styles.unitButtons}>
            {units.map((unit) => (
              <Pressable
                key={unit}
                onPress={() => setToUnit(unit)}
                style={[
                  styles.unitBtn,
                  toUnit === unit && styles.unitBtnActive
                ]}
              >
                <Text style={[
                  styles.unitBtnText,
                  toUnit === unit && styles.unitBtnTextActive
                ]}>
                  {unit}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{result || '0'}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6200ee',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 15,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  content: {
    padding: 20,
  },
  typeButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 0,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: '#6200ee',
  },
  typeBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  typeBtnTextActive: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 0,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  unitButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  unitBtn: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 0,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  unitBtnActive: {
    backgroundColor: '#6200ee',
    borderColor: '#6200ee',
  },
  unitBtnText: {
    fontSize: 12,
    color: '#333',
  },
  unitBtnTextActive: {
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 0,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  resultBox: {
    backgroundColor: '#f0f0f0',
    borderRadius: 0,
    padding: 12,
    marginTop: 12,
  },
  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    textAlign: 'right',
  },
});

export default Converter;
