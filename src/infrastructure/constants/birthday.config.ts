/**
 * Capa Infrastructure: configuración y constantes.
 * Datos que puedes personalizar para tu amiga.
 */

import type { BirthdayPerson, SectionContent } from '../../domain';

export const BIRTHDAY_CONFIG: BirthdayPerson = {
  name: 'Yoza',
  nickname: 'Yoza',
  birthDate: new Date(new Date().getFullYear(), 1, 18), // 18 de febrero (ajusta día/mes)
  message: 'Feliz cumpleaños 🌸',
};

// Mensajes emocionales que aparecen secuencialmente
export const EMOTIONAL_MESSAGES = [
  'Te conozco desde hace años...',
  'Y aunque el tiempo pasó...',
  'Siempre te guardo cariño.',
  'Tal vez no hablamos como antes,',
  'pero siempre te deseo cosas bonitas.',
];

export const SECTIONS: SectionContent[] = [
  {
    id: 'wish',
    title: 'Tu día especial',
    subtitle: 'Porque te lo mereces',
    content:
      'Hoy celebramos todo lo que eres: tu risa, tu amistad y cada momento que compartimos. Gracias por estar siempre.',
    emoji: '🌹',
  },
  {
    id: 'memories',
    title: 'Un brindis por nosotras',
    subtitle: 'Recuerdos que no se borran',
    content:
      'Cada aventura, cada charla hasta tarde y cada apoyo incondicional. Aquí va por muchas más.',
    emoji: '🌷',
  },
  {
    id: 'future',
    title: 'Lo que viene',
    subtitle: 'Más historias por vivir',
    content:
      'Que este nuevo año te traiga salud, viajes, sueños cumplidos y mucho amor. ¡Feliz cumple!',
    emoji: '🌸',
  },
];
