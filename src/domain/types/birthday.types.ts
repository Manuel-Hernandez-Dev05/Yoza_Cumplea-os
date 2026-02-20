/**
 * Capa Domain: tipos e interfaces del negocio.
 * Sin dependencias de frameworks ni UI.
 */

export interface BirthdayPerson {
  name: string;
  nickname?: string;
  birthDate: Date;
  message: string;
}

export interface CountdownTarget {
  date: Date;
  label: string;
}

export interface SectionContent {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  emoji?: string;
}

export type ThemeMode = 'light' | 'dark';
