import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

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
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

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
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <AnimatedButton
          onPress={() => navigation.goBack()}
          title="← Back"
          style={{ marginRight: 15 }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>Age Calculator</Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 16 }}>Enter your birth date</Text>
          
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 }}>Day</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, textAlign: 'center', backgroundColor: colors.background }}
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
                placeholderTextColor="gray"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 }}>Month</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, textAlign: 'center', backgroundColor: colors.background }}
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
                placeholderTextColor="gray"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 }}>Year</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, textAlign: 'center', backgroundColor: colors.background }}
                placeholder="1990"
                keyboardType="decimal-pad"
                value={year}
                onChangeText={setYear}
                maxLength={4}
                placeholderTextColor={colors.text}
              />
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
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

        {result && (
          <View style={{ backgroundColor: colors.background, padding: 20, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 16, textAlign: 'center' }}>Your Age</Text>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.primary }}>{result.years}</Text>
                <Text style={{ fontSize: 12, color: colors.text, marginTop: 4 }}>Years</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.primary }}>{result.months}</Text>
                <Text style={{ fontSize: 12, color: colors.text, marginTop: 4 }}>Months</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 28, fontWeight: 'bold', color: colors.primary }}>{result.days}</Text>
                <Text style={{ fontSize: 12, color: colors.text, marginTop: 4 }}>Days</Text>
              </View>
            </View>

            <View style={{ backgroundColor: colors.background, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ fontSize: 12, color: colors.text }}>Total Days Lived</Text>
              <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.primary, marginTop: 4 }}>{result.totalDays.toLocaleString()}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default AgeCalculator;
