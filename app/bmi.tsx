import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const BMICalculator = () => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [bmi, setBMI] = useState<number | null>(null);
  const [category, setCategory] = useState('');
  const router = useRouter();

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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>BMI Calculator</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.unitToggle}>
          {(['metric', 'imperial'] as const).map((u) => (
            <Pressable
              key={u}
              onPress={() => {
                setUnit(u);
                handleClear();
              }}
              style={[
                styles.unitBtn,
                unit === u && styles.unitBtnActive
              ]}
            >
              <Text style={[
                styles.unitBtnText,
                unit === u && styles.unitBtnTextActive
              ]}>
                {u === 'metric' ? 'Metric' : 'Imperial'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Weight{unit === 'metric' ? ' (kg)' : ' (lbs)'}</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter weight"
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Height</Text>
          {unit === 'metric' ? (
            <>
              <TextInput
                style={styles.input}
                placeholder="Enter height (cm)"
                keyboardType="decimal-pad"
                value={height}
                onChangeText={setHeight}
                placeholderTextColor="#999"
              />
            </>
          ) : (
            <>
              <TextInput
                style={styles.input}
                placeholder="Feet"
                keyboardType="decimal-pad"
                value={height}
                onChangeText={setHeight}
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, { marginTop: 10 }]}
                placeholder="Inches"
                keyboardType="decimal-pad"
                value={heightCm}
                onChangeText={setHeightCm}
                placeholderTextColor="#999"
              />
            </>
          )}
        </View>

        <View style={styles.buttonRow}>
          <Pressable onPress={handleCalculate} style={styles.calculateBtn}>
            <Text style={styles.calculateBtnText}>Calculate</Text>
          </Pressable>
          <Pressable onPress={handleClear} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>
        </View>

        {bmi !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Your BMI</Text>
            <Text style={styles.resultValue}>{bmi.toFixed(1)}</Text>
            <View style={[styles.categoryBadge, getCategoryColor(category)]}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>• Underweight: &lt; 18.5</Text>
              <Text style={styles.infoText}>• Normal: 18.5 - 24.9</Text>
              <Text style={styles.infoText}>• Overweight: 25 - 29.9</Text>
              <Text style={styles.infoText}>• Obese: ≥ 30</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Underweight':
      return { backgroundColor: '#2196F3' };
    case 'Normal weight':
      return { backgroundColor: '#4CAF50' };
    case 'Overweight':
      return { backgroundColor: '#FF9800' };
    case 'Obese':
      return { backgroundColor: '#F44336' };
    default:
      return { backgroundColor: '#666' };
  }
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
  unitToggle: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  unitBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 0,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
  },
  unitBtnActive: {
    backgroundColor: '#6200ee',
  },
  unitBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  unitBtnTextActive: {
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
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 0,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  calculateBtn: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 0,
    alignItems: 'center',
  },
  calculateBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearBtn: {
    flex: 1,
    backgroundColor: '#f44336',
    paddingVertical: 14,
    borderRadius: 0,
    alignItems: 'center',
  },
  clearBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 0,
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  resultValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 0,
    marginBottom: 16,
  },
  categoryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  infoBox: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 0,
    width: '100%',
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    marginVertical: 4,
  },
});

export default BMICalculator;
