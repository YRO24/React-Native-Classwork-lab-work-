import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const TipCalculator = () => {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercentage, setTipPercentage] = useState('15');
  const [numPeople, setNumPeople] = useState('1');
  const [result, setResult] = useState<{
    tipAmount: number;
    totalAmount: number;
    perPerson: number;
  } | null>(null);
  const router = useRouter();

  const presetTips = [10, 15, 18, 20, 25];

  const calculateTip = () => {
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercentage);
    const people = parseInt(numPeople) || 1;

    if (bill > 0 && tip >= 0) {
      const tipAmount = (bill * tip) / 100;
      const totalAmount = bill + tipAmount;
      const perPerson = totalAmount / people;

      setResult({
        tipAmount,
        totalAmount,
        perPerson
      });
    }
  };

  const handleBillChange = (text: string) => {
    setBillAmount(text);
  };

  const handleBillBlur = () => {
    if (billAmount) {
      calculateTip();
    }
  };

  const handleTipChange = (text: string) => {
    setTipPercentage(text);
    if (billAmount) {
      const bill = parseFloat(billAmount);
      const tip = parseFloat(text);
      const people = parseInt(numPeople) || 1;
      if (bill > 0 && tip >= 0) {
        const tipAmount = (bill * tip) / 100;
        const totalAmount = bill + tipAmount;
        const perPerson = totalAmount / people;
        setResult({
          tipAmount,
          totalAmount,
          perPerson
        });
      }
    }
  };

  const handlePeopleChange = (text: string) => {
    setNumPeople(text);
    if (billAmount && tipPercentage) {
      const bill = parseFloat(billAmount);
      const tip = parseFloat(tipPercentage);
      const people = parseInt(text) || 1;
      if (bill > 0 && tip >= 0 && people > 0) {
        const tipAmount = (bill * tip) / 100;
        const totalAmount = bill + tipAmount;
        const perPerson = totalAmount / people;
        setResult({
          tipAmount,
          totalAmount,
          perPerson
        });
      }
    }
  };

  const handleClear = () => {
    setBillAmount('');
    setTipPercentage('15');
    setNumPeople('1');
    setResult(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Tip Calculator</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Bill Amount ($)</Text>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            keyboardType="decimal-pad"
            value={billAmount}
            onChangeText={handleBillChange}
            onBlur={handleBillBlur}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Tip Percentage (%)</Text>
          <View style={styles.presetButtons}>
            {presetTips.map((tip) => (
              <Pressable
                key={tip}
                onPress={() => handleTipChange(tip.toString())}
                style={[
                  styles.presetBtn,
                  tipPercentage === tip.toString() && styles.presetBtnActive
                ]}
              >
                <Text style={[
                  styles.presetBtnText,
                  tipPercentage === tip.toString() && styles.presetBtnTextActive
                ]}>
                  {tip}%
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            style={[styles.input, { marginTop: 12 }]}
            placeholder="Enter custom percentage"
            keyboardType="decimal-pad"
            value={tipPercentage}
            onChangeText={handleTipChange}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Number of People</Text>
          <View style={styles.numberControl}>
            <Pressable
              onPress={() => {
                const current = parseInt(numPeople) || 1;
                if (current > 1) handlePeopleChange((current - 1).toString());
              }}
              style={styles.numberBtn}
            >
              <Text style={styles.numberBtnText}>−</Text>
            </Pressable>
            <TextInput
              style={styles.numberInput}
              keyboardType="decimal-pad"
              value={numPeople}
              onChangeText={handlePeopleChange}
              placeholderTextColor="#999"
            />
            <Pressable
              onPress={() => {
                const current = parseInt(numPeople) || 1;
                handlePeopleChange((current + 1).toString());
              }}
              style={styles.numberBtn}
            >
              <Text style={styles.numberBtnText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <Pressable onPress={handleClear} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Bill Amount</Text>
              <Text style={styles.resultValue}>${billAmount}</Text>
            </View>
            <View style={[styles.resultRow, styles.resultRowBorder]}>
              <Text style={styles.resultLabel}>Tip Amount</Text>
              <Text style={styles.resultValue}>${result.tipAmount.toFixed(2)}</Text>
            </View>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabelMain}>Total Amount</Text>
              <Text style={styles.resultValueMain}>${result.totalAmount.toFixed(2)}</Text>
            </View>
            {parseInt(numPeople) > 1 && (
              <View style={[styles.resultRow, { borderTopWidth: 1, borderTopColor: '#e0e0e0', paddingTop: 12, marginTop: 12 }]}>
                <Text style={styles.resultLabel}>Per Person</Text>
                <Text style={styles.resultValuePerPerson}>${result.perPerson.toFixed(2)}</Text>
              </View>
            )}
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
  presetButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  presetBtn: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    borderRadius: 0,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  presetBtnActive: {
    backgroundColor: '#6200ee',
    borderColor: '#6200ee',
  },
  presetBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  presetBtnTextActive: {
    color: '#fff',
  },
  numberControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  numberBtn: {
    width: 50,
    height: 50,
    borderRadius: 0,
    backgroundColor: '#6200ee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberBtnText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  numberInput: {
    flex: 1,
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
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  resultRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 12,
    marginBottom: 12,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  resultLabelMain: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  resultValueMain: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  resultValuePerPerson: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
  },
});

export default TipCalculator;
