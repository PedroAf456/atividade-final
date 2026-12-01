import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { style } from './styles';
type Props = TouchableOpacityProps & { text: string; loading?: boolean };
export function Button({ text, loading = false, disabled, ...rest }: Props) {
  return <TouchableOpacity {...rest} disabled={disabled || loading} style={[style.button, (disabled || loading) && { opacity: 0.7 }]} activeOpacity={0.7}>
    {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={style.textButton}>{text}</Text>}
  </TouchableOpacity>;
}
