import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const TipCalculator = () => {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercentage, setTipPercentage] = useState('15');
  const [numPeople, setNumPeople] = useState('1');
  const [result, setResult] = useState<{
    tipAmount: number;
    totalAmount: number;
    perPerson: number;
  } | null>(null);
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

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
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <AnimatedButton
          onPress={() => navigation.goBack()}
          title="← Back"
          style={{ marginRight: 15 }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>Tip Calculator</Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Bill Amount ($)</Text>
          <TextInput
            style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
            placeholder="0.00"
            keyboardType="decimal-pad"
            value={billAmount}
            onChangeText={handleBillChange}
            onBlur={handleBillBlur}
            placeholderTextColor={colors.text}
          />
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Tip Percentage (%)</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
            {presetTips.map((tip) => (
              <AnimatedButton
                key={tip}
                onPress={() => handleTipChange(tip.toString())}
                title={`${tip}%`}
                style={{
                  flex: 1,
                  backgroundColor: tipPercentage === tip.toString() ? colors.primary : colors.background,
                  paddingVertical: 10,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: tipPercentage === tip.toString() ? colors.primary : colors.border
                }}
                textStyle={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: tipPercentage === tip.toString() ? 'white' : colors.text
                }}
              />
            ))}
          </View>
          <TextInput
            style={{ marginTop: 12, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
            placeholder="Enter custom percentage"
            keyboardType="decimal-pad"
            value={tipPercentage}
            onChangeText={handleTipChange}
            placeholderTextColor={colors.text}
          />
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Number of People</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <AnimatedButton
              onPress={() => {
                const current = parseInt(numPeople) || 1;
                if (current > 1) handlePeopleChange((current - 1).toString());
              }}
              title="−"
              style={{ width: 50, height: 50, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}
              textStyle={{ fontSize: 24, color: 'white', fontWeight: 'bold' }}
            />
            <TextInput
              style={{ flex: 1, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, textAlign: 'center', backgroundColor: colors.background }}
              keyboardType="decimal-pad"
              value={numPeople}
              onChangeText={handlePeopleChange}
              placeholderTextColor={colors.text}
            />
            <AnimatedButton
              onPress={() => {
                const current = parseInt(numPeople) || 1;
                handlePeopleChange((current + 1).toString());
              }}
              title="+"
              style={{ width: 50, height: 50, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}
              textStyle={{ fontSize: 24, color: 'white', fontWeight: 'bold' }}
            />
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          <AnimatedButton
            onPress={handleClear}
            title="Clear"
            style={{ flex: 1, backgroundColor: colors.danger, paddingVertical: 14, alignItems: 'center' }}
            textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
          />
        </View>

        {result && (
          <View style={{ backgroundColor: colors.background, padding: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }}>
              <Text style={{ fontSize: 14, color: colors.text }}>Bill Amount</Text>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>${billAmount}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border, paddingBottom: 12, marginBottom: 12 }}>
              <Text style={{ fontSize: 14, color: colors.text }}>Tip Amount</Text>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>${result.tipAmount.toFixed(2)}</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>Total Amount</Text>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.secondary }}>${result.totalAmount.toFixed(2)}</Text>
            </View>
            {parseInt(numPeople) > 1 && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, marginTop: 12 }}>
                <Text style={{ fontSize: 14, color: colors.text }}>Per Person</Text>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.primary }}>${result.perPerson.toFixed(2)}</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default TipCalculator;
