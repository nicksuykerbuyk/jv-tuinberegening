/**
 * Foto's van de vorige site staan in src/assets/ onder hun oorspronkelijke bestandsnaam.
 * photo('Electro-Suy.jpeg') geeft de afbeelding terug, of undefined als ze er (nog) niet is.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/*.{jpeg,jpg,png,webp}', { eager: true });

export const photo = (name: string): ImageMetadata | undefined => files[`/src/assets/${name}`]?.default;

/** Beschrijvende alt-teksten per foto (de foto's van de vorige site hadden er geen). */
const alts: Record<string, string> = {
  'JV-Tuinberegening-1.jpg': 'Pop-upsproeier besproeit een gazon naast een terras en een haag',
  'JV-Tuinberegening-2.jpg': 'Sproeier besproeit het gazon voor een tonsauna',
  'JV-Tuinberegening-4.jpg': 'Sproeier besproeit een gazon voor een bakstenen gevel met een tuinbank',
  'JV-Tuinberegening-8.jpg': 'Sproeikop langs de rand van een gazon bij een bakstenen bijgebouw',
  'JV-Tuinberegening-9.jpg': 'Verzonken sproeikop in een gazon naast een pad en een haag',
  'JV-Tuinberegening-12.jpg': 'Sproeier aan de rand van het gras besproeit het gazon bij een bijgebouw',
  'JV-Tuinberegening-13.jpg': 'Waterdruppels van een sproeier op de bladeren van een boom',
  'JV-Tuinberegening-14.jpg': 'Sproeier besproeit een border met siergrassen voor een witte woning',
  'JV-Tuinberegening-15.jpg': 'Sproeier tussen hoge siergrassen in een bostuin',
  'JV-Tuinberegening-17.jpg': 'Sproeier besproeit de beplanting langs een terras',
  'JV-Tuinberegening-21.jpg': 'Sproeier besproeit gazon en siergrassen bij een poolhouse met rieten dak',
  'JV-Tuinberegening-22.jpg': 'Beregende tuin met siergrassen en een poolhouse met rieten dak',
  'JV-Tuinberegening-23.jpg': 'Sproeiers besproeien het gazon en de siergrassen bij een poolhouse met rieten dak',
  'JV-Tuinberegening-25.jpg': 'Tuin met zwembad en poolhouse met rieten dak, besproeid door sproeiers',
  'JV-Tuinberegening-26.jpg': 'Sproeier besproeit een tuin met siergrassen en een boom',
  'JV-Tuinberegening-27.jpg': 'Sproeier besproeit struiken en bomen in tegenlicht',
  'JV-Tuinberegening-28.jpg': 'Sproeier besproeit een struik aan de rand van het gazon',
  'JV-Tuinberegening-29.jpg': 'Sproeiers besproeien het gazon naast een zwembad',
  'JV-Tuinberegening-30.jpg': 'Sproeiers besproeien het gazon langs het zwembad bij een poolhouse',
  'JV-Tuinberegening-32.jpg': 'Pop-upsproeier in werking aan de rand van een gazon',
  'JV-Tuinberegening-33.jpg': 'Sproeier besproeit een groot gazon met siergrassen en bomen',
  'JV-Tuinberegening-34.jpg': 'Sproeier besproeit een gazon voor een groene haag',
  'JV-Tuinberegening-35.jpg': 'Sproeier besproeit een gazon langs een grindpad',
  'JV-Tuinberegening-36.jpg': 'Sproeier besproeit een fris groen gazon',
  'JV-Tuinberegening-37.jpg': 'Sproeiers besproeien een gazon onder hoge bomen',
  'JV-Tuinberegening-39.jpg': 'Twee sproeiers besproeien een groot gazon in een bostuin',
  'JV-Tuinberegening-44.jpg': 'Sproeier besproeit hoog gras met een villa op de achtergrond',
  'JV-Tuinberegening-45.jpg': 'Sproeiers besproeien een ruim gazon bij een woning',
  'JV-Tuinberegening-48.jpg': 'Druppelslang die water geeft aan de grond',
  'JV-Tuinberegening-49.jpg': 'Waterdruppel aan een druppelslang in de border',
  'JV-Tuinberegening-50.jpg': 'Druppelslang op de grond onder de beplanting',
  'JV-Tuinberegening-51.jpg': 'Druppelslang tussen afgevallen bladeren onder een haag',
};

export const altFor = (name: string, fallback = 'Realisatie van JV Tuinberegening'): string => alts[name] ?? fallback;
