import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const AgeCalculator = () => {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
  } | null>(null);
  const router = useRouter();

  const calculateAge = () => {
    if (!day || !month || !year) return;

    const today = new Date();
    const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));

    if (birthDate > today) {
      alert('Birth date cannot be in the future');
      return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24));

    setResult({ years, months, days, totalDays });
  };

  const handleCalculate = () => {
    calculateAge();
  };

  const handleClear = () => {
    setDay('');
    setMonth('');
    setYear('');
    setResult(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Age Calculator</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.subtitle}>Enter your birth date</Text>
          
          <View style={styles.dateInputs}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Day</Text>
              <TextInput
                style={styles.input}
                placeholder="01"
                keyboardType="decimal-pad"
                value={day}
                onChangeText={(text) => {
                  const num = parseInt(text);
                  if (text === '' || (num >= 1 && num <= 31)) {
                    setDay(text);
                  }
                }}
                maxLength={2}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Month</Text>
              <TextInput
                style={styles.input}
                placeholder="01"
                keyboardType="decimal-pad"
                value={month}
                onChangeText={(text) => {
                  const num = parseInt(text);
                  if (text === '' || (num >= 1 && num <= 12)) {
                    setMonth(text);
                  }
                }}
                maxLength={2}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Year</Text>
              <TextInput
                style={styles.input}
                placeholder="1990"
                keyboardType="decimal-pad"
                value={year}
                onChangeText={setYear}
                maxLength={4}
                placeholderTextColor="#999"
              />
            </View>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <Pressable onPress={handleCalculate} style={styles.calculateBtn}>
            <Text style={styles.calculateBtnText}>Calculate</Text>
          </Pressable>
          <Pressable onPress={handleClear} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Your Age</Text>
            
            <View style={styles.ageDisplay}>
              <View style={styles.ageItem}>
                <Text style={styles.ageValue}>{result.years}</Text>
                <Text style={styles.ageLabel}>Years</Text>
              </View>
              <View style={styles.ageItem}>
                <Text style={styles.ageValue}>{result.months}</Text>
                <Text style={styles.ageLabel}>Months</Text>
              </View>
              <View style={styles.ageItem}>
                <Text style={styles.ageValue}>{result.days}</Text>
                <Text style={styles.ageLabel}>Days</Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Total Days Lived</Text>
              <Text style={styles.infoValue}>{result.totalDays.toLocaleString()}</Text>
            </View>
          </View>
        )}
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
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  dateInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 0,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  ageDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  ageItem: {
    alignItems: 'center',
  },
  ageValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  ageLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  infoBox: {
    backgroundColor: '#f5f5f5',
    borderRadius: 0,
    padding: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
  },
  infoValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginTop: 4,
  },
});

export default AgeCalculator;
