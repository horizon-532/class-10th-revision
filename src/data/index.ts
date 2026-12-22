import { BIOLOGY_EXPERIMENTS, CHEMISTRY_EXPERIMENTS } from './bioChemData';
import { LAB_LIST, LAB_METADATA } from './labs';
import { PHYSICS_EXPERIMENTS } from './physicsData';
import type { ExperimentData, SubjectId } from '../types/lab';

export { LAB_LIST, LAB_METADATA };

export const ALL_EXPERIMENTS: ExperimentData[] = [
  ...BIOLOGY_EXPERIMENTS,
  ...CHEMISTRY_EXPERIMENTS,
  ...PHYSICS_EXPERIMENTS,
];

export const EXPERIMENTS_BY_SUBJECT: Record<SubjectId, ExperimentData[]> = {
  biology: BIOLOGY_EXPERIMENTS,
  chemistry: CHEMISTRY_EXPERIMENTS,
  physics: PHYSICS_EXPERIMENTS,
};

export function findExperimentById(id: string): ExperimentData | undefined {
  return ALL_EXPERIMENTS.find((exp) => exp.id === id);
}
