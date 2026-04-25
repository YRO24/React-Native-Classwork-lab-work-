/**
 * UI Test for ToolCard component
 * Minimal test suite using React Native Testing Library
 */

import { fireEvent, render } from '@testing-library/react-native';
import { ToolCard } from '../app/components/ToolCard';

describe('ToolCard - UI Component', () => {
  it('renders tool name correctly', () => {
    const { getByText } = render(
      <ToolCard title="Word Counter" onPress={() => {}} />
    );
    expect(getByText('Word Counter')).toBeTruthy();
  });

  it('calls onPress when card is pressed', () => {
    const mockPress = jest.fn();
    const { getByTestId } = render(
      <ToolCard title="Text Reverser" onPress={mockPress} testID="card-1" />
    );
    
    fireEvent.press(getByTestId('card-1'));
    expect(mockPress).toHaveBeenCalled();
  });

  it('displays different tool names', () => {
    const { getByText, rerender } = render(
      <ToolCard title="Calculator" onPress={() => {}} />
    );
    expect(getByText('Calculator')).toBeTruthy();

    rerender(<ToolCard title="Tip Calculator" onPress={() => {}} />);
    expect(getByText('Tip Calculator')).toBeTruthy();
  });
});
