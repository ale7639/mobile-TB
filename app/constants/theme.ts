import { TextStyle } from 'react-native';

export const COLORS = {
  primary: '#1E3A8A', // Azul escuro
  secondary: '#3B82F6', // Azul médio
  accent: '#F59E0B', // Amarelo/laranja
  background: '#F8FAFC', // Fundo claro
  surface: '#FFFFFF', // Superfícies brancas
  textPrimary: '#1F2937', // Texto principal
  textSecondary: '#6B7280', // Texto secundário
  textMuted: '#9CA3AF', // Texto muted
  border: '#E5E7EB', // Bordas
  error: '#EF4444', // Erro
  success: '#10B981', // Sucesso
  warning: '#F59E0B', // Aviso
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as TextStyle['fontWeight'],
    lineHeight: 40,
    color: COLORS.textPrimary,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as TextStyle['fontWeight'],
    lineHeight: 32,
    color: COLORS.textPrimary,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 28,
    color: COLORS.textPrimary,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as TextStyle['fontWeight'],
    lineHeight: 24,
    color: COLORS.textPrimary,
  },
  bodySecondary: {
    fontSize: 16,
    fontWeight: 'normal' as TextStyle['fontWeight'],
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  caption: {
    fontSize: 14,
    fontWeight: 'normal' as TextStyle['fontWeight'],
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as TextStyle['fontWeight'],
    lineHeight: 24,
    color: COLORS.surface,
  },
};