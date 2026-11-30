import { AgeStage, InspirationCard } from '../types/infinity';
import { getStageMedia } from './stageMedia';

/**
 * Editable editorial catalog for the "Infinity Inspiration" carousel.
 * Structured to scale cleanly to 50+ cards across the 5 Infinity One divisions
 * (Move, Fuel, Life, Mind, Lab) without duplicating component logic.
 */
export const INSPIRATION_CARDS: InspirationCard[] = [
  {
    id: 'insp-01',
    division: 'move',
    divisionName: 'Infinity Move',
    accent: '#B9F58F',
    quote: 'No entrenas para tener menos años. Entrenas para tener más vida.',
    reflection: 'La fuerza funcional protege tu autonomía en cada década.',
    stageMediaSlot: 'homeFuerza',
    imageAlt: 'Entrenamiento de fuerza funcional en casa adaptado a tu etapa',
  },
  {
    id: 'insp-02',
    division: 'life',
    divisionName: 'Infinity Life',
    accent: '#35C8C1',
    quote: 'Cada etapa. Tu mejor versión.',
    reflection: 'La longevidad real se construye con decisiones sostenibles, no con extremos.',
    stageMediaSlot: 'lifeBanner',
    imageAlt: 'Movimiento consciente al aire libre para una longevidad activa',
  },
  {
    id: 'insp-03',
    division: 'lab',
    divisionName: 'Infinity Lab',
    accent: '#C4CDD0',
    quote: 'Menos mitos. Más ciencia. Mejores decisiones.',
    reflection: 'Cuando entiendes cómo responde tu cuerpo, cuidar tu salud deja de ser confuso.',
    stageMediaSlot: 'gymFuerza',
    imageAlt: 'Entrenamiento inteligente basado en evidencia con buena técnica',
  },
  {
    id: 'insp-04',
    division: 'mind',
    divisionName: 'Infinity Mind',
    accent: '#B0A6F0',
    quote: 'Descansar también es una manera de avanzar.',
    reflection: 'El músculo se adapta y la mente se aclara cuando respetas tus pausas.',
    stageMediaSlot: 'homeMovilidad',
    imageAlt: 'Respiración serena y movilidad consciente en luz natural',
  },
  {
    id: 'insp-05',
    division: 'fuel',
    divisionName: 'Infinity Fuel',
    accent: '#F4BA68',
    quote: 'Comer bien no debería sentirse como un castigo, sino como combustible real.',
    reflection: 'Proteína de calidad, fibra y comida cercana a su origen sostienen tu energía.',
    imagePath: '/src/assets/images/pillar_nutricion_preview_1796002809136.jpg',
    imageAlt: 'Plato balanceado con ingredientes reales y colores naturales',
  },
  {
    id: 'insp-06',
    division: 'move',
    divisionName: 'Infinity Move',
    accent: '#B9F58F',
    quote: 'Veinte minutos constantes superan a una hora perfecta que nunca empieza.',
    reflection: 'La regularidad serena transforma más que el esfuerzo esporádico.',
    stageMediaSlot: 'homeCardio',
    imageAlt: 'Movimiento aeróbico constante al aire libre',
  },
  {
    id: 'insp-07',
    division: 'fuel',
    divisionName: 'Infinity Fuel',
    accent: '#F4BA68',
    quote: 'Hidratarte a tiempo es la forma más simple de cuidar tu enfoque.',
    reflection: 'Pequeños sorbos distribuidos en el día sostienen tu claridad física y mental.',
    imagePath: '/src/assets/images/meal_gallopinto_bowl_1796003334258.jpg',
    imageAlt: 'Desayuno latinoamericano equilibrado con comida real',
  },
  {
    id: 'insp-08',
    division: 'life',
    divisionName: 'Infinity Life',
    accent: '#35C8C1',
    quote: 'La edad no define tus límites; tus hábitos diarios dibujan tu margen.',
    reflection: 'Nunca es tarde para recuperar equilibrio, postura y confianza corporal.',
    stageMediaSlot: 'homeFuerza',
    imageAlt: 'Adulto practicando movimiento funcional con postura firme',
  },
  {
    id: 'insp-09',
    division: 'mind',
    divisionName: 'Infinity Mind',
    accent: '#B0A6F0',
    quote: 'Tres exhalaciones lentas pueden cambiar por completo el tono de tu tarde.',
    reflection: 'Regular tu sistema nervioso es una habilidad entrenable todos los días.',
    stageMediaSlot: 'homeMovilidad',
    imageAlt: 'Pausa de respiración guiada en un entorno tranquilo',
  },
  {
    id: 'insp-10',
    division: 'lab',
    divisionName: 'Infinity Lab',
    accent: '#C4CDD0',
    quote: 'Cuidar tus articulaciones hoy es invertir en la libertad de mañana.',
    reflection: 'Técnica limpia, progresión conservadora y escucha corporal siempre ganan.',
    stageMediaSlot: 'gymFuerza',
    imageAlt: 'Trabajo de fuerza controlado en gimnasio con foco en técnica',
  },
  {
    id: 'insp-11',
    division: 'fuel',
    divisionName: 'Infinity Fuel',
    accent: '#F4BA68',
    quote: 'Tu plato puede ser sencillo, latinoamericano y profundamente nutritivo.',
    reflection: 'No necesitas ingredientes exóticos para nutrir tu salud a largo plazo.',
    imagePath: '/src/assets/images/meal_pollo_frijoles_1796003334466.jpg',
    imageAlt: 'Almuerzo balanceado con proteína, legumbres y vegetales frescos',
  },
  {
    id: 'insp-12',
    division: 'move',
    divisionName: 'Infinity Move',
    accent: '#B9F58F',
    quote: 'One body. One life. Muévete con respeto, constancia y propósito.',
    reflection: 'Cada sesión que eliges hoy respalda la vida que quieres disfrutar mañana.',
    stageMediaSlot: 'lifeBanner',
    imageAlt: 'Persona caminando y entrenando con serenidad al amanecer',
  },
];

export function resolveInspirationImage(card: InspirationCard, stage: AgeStage): string {
  if (card.stageMediaSlot) {
    const media = getStageMedia(stage);
    return media.covers[card.stageMediaSlot];
  }
  return card.imagePath ?? getStageMedia(stage).covers.lifeBanner;
}
