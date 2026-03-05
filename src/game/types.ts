export type Color = "green" | "blue" | "red";
export type Phase =
  | "HOME"
  | "SETUP"
  | "AUCTION"
  | "POWER_CARDS"
  | "REVEAL"
  | "ANSWER"
  | "COUNTER"
  | "ROUND_RESULT"
  | "FINISHED";

export type Category =
  | "letter"
  | "seasons"
  | "position"
  | "nationalTeam"
  | "trophy"
  | "club";

export type Settings = {
  language: "en"; // na start tylko en
  answerSeconds: number; // domyślnie 30
  counterSeconds: number; // domyślnie 60
  roundsTotal: number; // np. 11
  cardsPerPlayer: {
    time: number;
    feint: number; // kiwka
    change: number; // zmiana koloru
  };
};

export type Player = {
  id: string;
  name: string;
  seat: number; // 0..5
  score: number;
  cardsLeft: Settings["cardsPerPlayer"];
};

export type QuestionSpec = {
  categories: Category[]; // 2 lub 3, bez powtórek w obrębie koloru na karcie
  // szczegóły per kategoria możesz dopisać później, na razie placeholdery:
  details: Record<string, any>;
};

export type RoundCard = {
  id: string;
  questions: Record<Color, QuestionSpec>;
  nextColorIndicator: Color; // mały kolorek na karcie
  middleColor: Color; // kolor środkowy (startowy na 1. karcie)
};

export type AuctionState = {
  currentBid: number;
  activePlayerIds: string[]; // kto jeszcze nie spasował
  passes: string[]; // kto spasował
  winnerPlayerId?: string;
};

export type RoundState = {
  index: number; // 1..roundsTotal
  card: RoundCard;
  activeColor: Color; // dla tej rundy
  phase: Phase;
  startingPlayerId: string; // kto odsłania kartę / inicjatywa
  answeringPlayerId?: string; // zwycięzca licytacji
  declaredCount?: number; // ile zadeklarował
  auction?: AuctionState;

  // modyfikatory z kart zagrywek (kumulują się)
  modifiers: {
    answerTimeMultiplier: number; // np. 1, 2, 0.5, 4...
    requiredDelta: number; // np. -1, 0, +2...
    forcedColor?: Color; // jeśli zmiana koloru
  };

  // wyniki rundy
  answerOutcome?: "success" | "fail";
  counterOutcome?: "found" | "not_found";
  finalToken?: "green" | "red";
  pointsAwarded?: 1 | -1;
};

export type GameState = {
  version: 1;
  savedAt: number; // unix ms
  settings: Settings;
  players: Player[];
  rounds: RoundState[];
  currentRoundIndex: number; // indeks w rounds
  finished: boolean;
};
