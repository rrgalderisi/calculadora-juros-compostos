
export interface SimulationResult {
  month: number;
  interest: number;
  totalInvested: number;
  totalInterest: number;
  totalAccumulated: number;
}

export interface SimulationSummary {
  finalValue: number;
  totalInvested: number;
  totalInterest: number;
  data: SimulationResult[];
}

export type RateType = 'monthly' | 'annual';
export type PeriodType = 'months' | 'years';

export interface SimulationInputs {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: RateType;
  period: number;
  periodType: PeriodType;
}
