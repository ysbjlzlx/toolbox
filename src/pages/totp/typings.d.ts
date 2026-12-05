export interface TotpI {
  id: string;
  issuer: string;
  account?: string;
  secretKey: string;
}

export type TotpDraft = Omit<TotpI, "id">;
