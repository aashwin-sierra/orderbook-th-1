export type PriceLevel = [price: number, size: number];

export type SnapshotMessage = {
  type: "snapshot";
  symbol: string;
  timestamp: number;
  sequence: number;
  bids: PriceLevel[];
  asks: PriceLevel[];
};

export type DeltaMessage = {
  type: "delta";
  symbol: string;
  timestamp: number;
  sequence: number;
  bids?: PriceLevel[];
  asks?: PriceLevel[];
};

export type OrderbookMessage = SnapshotMessage | DeltaMessage;
