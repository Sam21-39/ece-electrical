import wiringSafety from './chapters/wiring-safety';
import dcCircuits from './chapters/dc-circuits';
import acCircuits from './chapters/ac-circuits';
import transformersMachines from './chapters/transformers-machines';
import diodes from './chapters/diodes';
import transistorsOpamps from './chapters/transistors-opamps';
import papers from './papers';

export const chapters = [wiringSafety, dcCircuits, acCircuits, transformersMachines, diodes, transistorsOpamps];
export const chapterById = (id: string) => chapters.find((c) => c.id === id);
export { papers };
