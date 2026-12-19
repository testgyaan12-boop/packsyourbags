import type { TripFilterCategory } from "../data/site";

export type PlanPreset = {
  intent?: string;
  tripTitle?: string;
};

export type TripQuery = {
  category: TripFilterCategory;
  month: string;
};

export type ConnectPrefill = {
  interest?: string;
  message?: string;
  key?: number;
};
