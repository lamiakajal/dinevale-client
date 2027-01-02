export type FloorTable = {
  id: string;
  name: string;
  capacity: number;
  area: "indoor" | "outdoor" | "bar";
  state: "free" | "taken" | "small";
};
