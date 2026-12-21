import { type Uzenet } from "./uzenet";

export type UzenetContextErtek = {
  uzenet: Uzenet;
  setUzenet: React.Dispatch<React.SetStateAction<Uzenet>>;
  megjelenitve: boolean;
  setMegjelenitve: React.Dispatch<React.SetStateAction<boolean>>;
};