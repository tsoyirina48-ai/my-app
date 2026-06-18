import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import { OpaqueColorValue, StyleProp, TextStyle } from 'react-native';

const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'person.fill': 'person',
  'person.badge.plus': 'person-add',
  'cart.fill': 'shopping-cart',
  'info.circle': 'info',
} as const;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: string; // Упрощаем до string, чтобы избежать конфликтов типов с iOS
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: any;
}) {
  return (
    <MaterialIcons 
      color={color as any} 
      size={size} 
      name={(MAPPING as any)[name] || 'help'} 
      style={style} 
    />
  );
}
