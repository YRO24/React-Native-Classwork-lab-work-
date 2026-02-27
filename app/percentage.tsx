import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const PercentageCalculator = () => {
  const [calcType, setCalcType] = useState<'percent_of' | 'what_percent' | 'percent_change'>('percent_of');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const router = useRouter();

  const calculate = () => {
    const val1 = parseFloat(value1);
    const val2 = parseFloat(value2);

    if (isNaN(val1) || isNaN(val2)) return;

    let res = 0;
    switch (calcType) {
      case 'percent_of':
        res = (val1 / 100) * val2;
        break;
      case 'what_percent':
        res = (val1 / val2) * 100;
        break;
      case 'percent_change':
        res = ((val2 - val1) / val1) * 100;
        break;
    }
    setResult(res);
  };

  const handleValueChange = (setText: (val: string) => void, text: string) => {
    setText(text);
  };

  const handleCalculate = () => {
    calculate();
  };

  const handleClear = () => {
    setValue1('');
    setValue2('');
    setResult(null);
  };

  const handleTypeChange = (type: typeof calcType) => {
    setCalcType(type);
    setValue1('');
    setValue2('');
    setResult(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Percentage</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.typeButtons}>
          <Pressable
            onPress={() => handleTypeChange('percent_of')}
            style={[
              styles.typeBtn,
              calcType === 'percent_of' && styles.typeBtnActive
            ]}
          >
            <Text style={[
              styles.typeBtnText,
              calcType === 'percent_of' && styles.typeBtnTextActive
            ]}>
              % of
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleTypeChange('what_percent')}
            style={[
              styles.typeBtn,
              calcType === 'what_percent' && styles.typeBtnActive
            ]}
          >
            <Text style={[
              styles.typeBtnText,
              calcType === 'what_percent' && styles.typeBtnTextActive
            ]}>
              What %
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleTypeChange('percent_change')}
            style={[
              styles.typeBtn,
              calcType === 'percent_change' && styles.typeBtnActive
            ]}
          >
            <Text style={[
              styles.typeBtnText,
              calcType === 'percent_change' && styles.typeBtnTextActive
            ]}>
              % Change
            </Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          {calcType === 'percent_of' && (
            <>
              <Text style={styles.label}>What is {value1 || '?'}% of {value2 || '?'}</Text>
              <TextInput
                style={styles.input}
                placeholder="Percentage (%)"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, { marginTop: 12 }]}
                placeholder="Number"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
                placeholderTextColor="#999"
              />
            </>
          )}

          {calcType === 'what_percent' && (
            <>
              <Text style={styles.label}>{value1 || '?'} is what % of {value2 || '?'}</Text>
              <TextInput
                style={styles.input}
                placeholder="Number"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, { marginTop: 12 }]}
                placeholder="Total"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
                placeholderTextColor="#999"
              />
            </>
          )}

          {calcType === 'percent_change' && (
            <>
              <Text style={styles.label}>Change from {value1 || '?'} to {value2 || '?'}</Text>
              <TextInput
                style={styles.input}
                placeholder="Original value"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, { marginTop: 12 }]}
                placeholder="New value"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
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

        {result !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Result</Text>
            <Text style={styles.resultValue}>{result.toFixed(2)}</Text>
            {calcType === 'percent_of' && <Text style={styles.resultUnit}>Units</Text>}
            {calcType === 'what_percent' && <Text style={styles.resultUnit}>%</Text>}
            {calcType === 'percent_change' && <Text style={styles.resultUnit}>% change</Text>}
          </View>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How it works</Text>
          {calcType === 'percent_of' && (
            <Text style={styles.infoText}>Calculates X% of a given number. Example: 20% of 100 = 20</Text>
          )}
          {calcType === 'what_percent' && (
            <Text style={styles.infoText}>Calculates what percentage a number is of a total. Example: 20 is 20% of 100</Text>
          )}
          {calcType === 'percent_change' && (
            <Text style={styles.infoText}>Calculates percentage change between two values. Example: Change from 100 to 120 = 20%</Text>
          )}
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
    marginBottom: 12,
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
    marginBottom: 20,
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
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  resultUnit: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 0,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default PercentageCalculator;
