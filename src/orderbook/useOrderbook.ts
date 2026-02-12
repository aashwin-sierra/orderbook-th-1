import React, { useEffect, useRef } from "react";
import { useWebsocket } from "../client/useWebsocket.ts";
import {
  type DeltaMessage,
  type OrderbookMessage,
  type PriceLevel,
  type SnapshotMessage,
} from "../types/orderbook.ts";

export const DEPTH = 50;
const OVERFLOW = 5;
const SIZE = DEPTH + OVERFLOW;

const removeBid = (price: number, bidsRef: React.RefObject<PriceLevel[]>) => {
  const index = bidsRef.current.findIndex(([p]) => p === price);
  if (index !== -1) {
    for (let i = index; i < SIZE - 1; i++) {
      bidsRef.current[i][0] = bidsRef.current[i + 1][0];
      bidsRef.current[i][1] = bidsRef.current[i + 1][1];
    }
    bidsRef.current[SIZE - 1][0] = 0;
    bidsRef.current[SIZE - 1][1] = 0;
  }
};

const removeAsk = (price: number, asksRef: React.RefObject<PriceLevel[]>) => {
  const index = asksRef.current.findIndex(([p]) => p === price);
  if (index !== -1) {
    for (let i = index; i < SIZE - 1; i++) {
      asksRef.current[i][0] = asksRef.current[i + 1][0];
      asksRef.current[i][1] = asksRef.current[i + 1][1];
    }
    asksRef.current[SIZE - 1][0] = 0;
    asksRef.current[SIZE - 1][1] = 0;
  }
};

const updateBid = (
  price: number,
  size: number,
  bidsRef: React.RefObject<PriceLevel[]>,
) => {
  const index = bidsRef.current.findIndex(([p]) => p === price);
  if (index !== -1) {
    bidsRef.current[index][1] = size;
  } else {
    let newIndex = -1;
    for (let i = 0; i < SIZE; i++) {
      if (bidsRef.current[i][0] === 0 || bidsRef.current[i][0] < price) {
        newIndex = i;
        break;
      }
    }
    if (newIndex !== -1) {
      for (let i = SIZE - 1; i > newIndex; i--) {
        bidsRef.current[i][0] = bidsRef.current[i - 1][0];
        bidsRef.current[i][1] = bidsRef.current[i - 1][1];
      }
      bidsRef.current[newIndex][0] = price;
      bidsRef.current[newIndex][1] = size;
    }
  }
};

const updateAsk = (
  price: number,
  size: number,
  asksRef: React.RefObject<PriceLevel[]>,
) => {
  const index = asksRef.current.findIndex(([p]) => p === price);
  if (index !== -1) {
    asksRef.current[index][1] = size;
  } else {
    let newIndex = -1;
    for (let i = 0; i < SIZE; i++) {
      if (asksRef.current[i][0] === 0 || asksRef.current[i][0] > price) {
        newIndex = i;
        break;
      }
    }
    if (newIndex !== -1) {
      for (let i = SIZE - 1; i > newIndex; i--) {
        asksRef.current[i][0] = asksRef.current[i - 1][0];
        asksRef.current[i][1] = asksRef.current[i - 1][1];
      }
      asksRef.current[newIndex][0] = price;
      asksRef.current[newIndex][1] = size;
    }
  }
};

const applySnapshot = (
  snapshot: SnapshotMessage,
  bidsRef: React.RefObject<PriceLevel[]>,
  asksRef: React.RefObject<PriceLevel[]>,
) => {
  for (let i = 0; i < SIZE; i++) {
    bidsRef.current[i][0] = snapshot.bids[i]?.[0] || 0;
    bidsRef.current[i][1] = snapshot.bids[i]?.[1] || 0;
    asksRef.current[i][0] = snapshot.asks[i]?.[0] || 0;
    asksRef.current[i][1] = snapshot.asks[i]?.[1] || 0;
  }
};

const applyDelta = (
  delta: DeltaMessage,
  bidsRef: React.RefObject<PriceLevel[]>,
  asksRef: React.RefObject<PriceLevel[]>,
) => {
  if (delta.bids) {
    for (const [price, size] of delta.bids) {
      if (size === 0) {
        removeBid(price, bidsRef);
      } else {
        updateBid(price, size, bidsRef);
      }
    }
  }
  if (delta.asks) {
    for (const [price, size] of delta.asks) {
      if (size === 0) {
        removeAsk(price, asksRef);
      } else {
        updateAsk(price, size, asksRef);
      }
    }
  }
};

export const useOrderbook = (
  onOrderBookUpdate: (bids: PriceLevel[], asks: PriceLevel[]) => void,
) => {
  const sendMessageRef = useRef<((data: string) => void) | null>(null);
  const bidsRef = useRef<PriceLevel[]>(
    Array.from({ length: SIZE }, () => [0, 0] as PriceLevel),
  );
  const asksRef = useRef<PriceLevel[]>(
    Array.from({ length: SIZE }, () => [0, 0] as PriceLevel),
  );
  const sequenceRef = useRef<number | null>(null);

  const { sendMessage, connect } = useWebsocket(
    (message: string) => {
      try {
        const data: OrderbookMessage = JSON.parse(message);
        console.log("Orderbook message:", data);
        if (data.type === "snapshot") {
          applySnapshot(data, bidsRef, asksRef);
          sequenceRef.current = data.sequence;
          onOrderBookUpdate(bidsRef.current, asksRef.current);
        } else if (
          data.type === "delta" &&
          data.sequence > (sequenceRef.current ?? Number.MAX_SAFE_INTEGER)
        ) {
          applyDelta(data, bidsRef, asksRef);
          sequenceRef.current = data.sequence;
          onOrderBookUpdate(bidsRef.current, asksRef.current);
        }
      } catch (error) {
        console.error("Failed to parse orderbook message:", error);
      }
    },
    (state: number) => {
      console.log("WebSocket status changed:", state);
      if (state === 1 && sendMessageRef.current) {
        // OPEN state
        sendMessageRef.current(JSON.stringify({ type: "subscribe" }));
      }
    },
  );

  useEffect(() => {
    sendMessageRef.current = sendMessage;
    connect();
  }, [connect, sendMessage]);
};
