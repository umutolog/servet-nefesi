export enum BreathingPhase {
  IDLE = 'IDLE',
  INHALE = 'INHALE',
  EXHALE = 'EXHALE',
}

export interface BreathingConfig {
  inhaleDuration: number; // in milliseconds
  exhaleDuration: number; // in milliseconds
}

export const DEFAULT_CONFIG: BreathingConfig = {
  inhaleDuration: 5000,
  exhaleDuration: 5000,
};