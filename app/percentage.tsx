import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const PercentageCalculator = () => {
  const [calcType, setCalcType] = useState<'percent_of' | 'what_percent' | 'percent_change'>('percent_of');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];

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
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' }}>
        <AnimatedButton
          onPress={() => navigation.goBack()}
          title="← Back"
          style={{ marginRight: 15 }}
          textStyle={{ color: 'white', fontSize: 16, fontWeight: '600' }}
        />
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white', flex: 1 }}>Percentage</Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          <AnimatedButton
            onPress={() => handleTypeChange('percent_of')}
            title="% of"
            style={{ flex: 1, paddingVertical: 10, backgroundColor: calcType === 'percent_of' ? colors.primary : colors.background, alignItems: 'center' }}
            textStyle={{ fontSize: 12, fontWeight: '600', color: calcType === 'percent_of' ? 'white' : colors.text }}
          />
          <AnimatedButton
            onPress={() => handleTypeChange('what_percent')}
            title="What %"
            style={{ flex: 1, paddingVertical: 10, backgroundColor: calcType === 'what_percent' ? colors.primary : colors.background, alignItems: 'center' }}
            textStyle={{ fontSize: 12, fontWeight: '600', color: calcType === 'what_percent' ? 'white' : colors.text }}
          />
          <AnimatedButton
            onPress={() => handleTypeChange('percent_change')}
            title="% Change"
            style={{ flex: 1, paddingVertical: 10, backgroundColor: calcType === 'percent_change' ? colors.primary : colors.background, alignItems: 'center' }}
            textStyle={{ fontSize: 12, fontWeight: '600', color: calcType === 'percent_change' ? 'white' : colors.text }}
          />
        </View>

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 16, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          {calcType === 'percent_of' && (
            <>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>What is {value1 || '?'}% of {value2 || '?'}</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
                placeholder="Percentage (%)"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor={colors.text}
              />
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background, marginTop: 12 }}
                placeholder="Number"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
                placeholderTextColor={colors.text}
              />
            </>
          )}

          {calcType === 'what_percent' && (
            <>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>{value1 || '?'} is what % of {value2 || '?'}</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
                placeholder="Number"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor={colors.text}
              />
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background, marginTop: 12 }}
                placeholder="Total"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
                placeholderTextColor={colors.text}
              />
            </>
          )}

          {calcType === 'percent_change' && (
            <>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 }}>Change from {value1 || '?'} to {value2 || '?'}</Text>
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background }}
                placeholder="Original value"
                keyboardType="decimal-pad"
                value={value1}
                onChangeText={(text) => handleValueChange(setValue1, text)}
                placeholderTextColor={colors.text}
              />
              <TextInput
                style={{ borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background, marginTop: 12 }}
                placeholder="New value"
                keyboardType="decimal-pad"
                value={value2}
                onChangeText={(text) => handleValueChange(setValue2, text)}
                placeholderTextColor={colors.text}
              />
            </>
          )}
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

        {result !== null && (
          <View style={{ backgroundColor: colors.background, padding: 20, marginBottom: 16, alignItems: 'center', shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Text style={{ fontSize: 14, color: colors.text, marginBottom: 8 }}>Result</Text>
            <Text style={{ fontSize: 40, fontWeight: 'bold', color: colors.primary }}>{result.toFixed(2)}</Text>
            {calcType === 'percent_of' && <Text style={{ fontSize: 14, color: colors.text, marginTop: 4 }}>Units</Text>}
            {calcType === 'what_percent' && <Text style={{ fontSize: 14, color: colors.text, marginTop: 4 }}>%</Text>}
            {calcType === 'percent_change' && <Text style={{ fontSize: 14, color: colors.text, marginTop: 4 }}>% change</Text>}
          </View>
        )}

        <View style={{ backgroundColor: colors.background, padding: 16, marginBottom: 20, shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 }}>How it works</Text>
          {calcType === 'percent_of' && (
            <Text style={{ fontSize: 14, color: colors.text, lineHeight: 20 }}>Calculates X% of a given number. Example: 20% of 100 = 20</Text>
          )}
          {calcType === 'what_percent' && (
            <Text style={{ fontSize: 14, color: colors.text, lineHeight: 20 }}>Calculates what percentage a number is of a total. Example: 20 is 20% of 100</Text>
          )}
          {calcType === 'percent_change' && (
            <Text style={{ fontSize: 14, color: colors.text, lineHeight: 20 }}>Calculates percentage change between two values. Example: Change from 100 to 120 = 20%</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default PercentageCalculator;
