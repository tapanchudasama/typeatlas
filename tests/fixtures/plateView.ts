import { measureFont } from '@/fonts/measure';
import type { PlateView } from '@/plate/getPlate';

const measured = measureFont('public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf');
export function plateView(over: Partial<PlateView> = {}): PlateView {
  return {
    slug: 'fraunces', name: 'Fraunces', plateNumber: 14, fieldColour: 'olive',
    fontUrl: '/fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf',
    licence: { name: 'SIL Open Font License 1.1', url: '/fonts/fraunces/OFL.txt' },
    credits: { designers: [], foundry: null, released: null }, story: [],
    tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null },
    measured, specimenWords: [{ text: 'Handgloves', wght: 400, axes: {} }],
    getIt: { label: 'Source on GitHub', url: 'https://github.com/google/fonts/tree/main/ofl/fraunces' },
    usage: [], roles: [], anatomy: null, pairings: [], collections: [], similar: [], ...over,
  };
}
