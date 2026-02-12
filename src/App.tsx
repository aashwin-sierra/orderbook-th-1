/* eslint-disable */
import { useRef, useState } from "react";
import "./App.css";
import { useOrderbook, DEPTH } from "./orderbook/useOrderbook.ts";
import type { PriceLevel } from "./types/orderbook.ts";

function App() {
  const [, refresh] = useState<object>(() => {});
  const bidsRef = useRef<PriceLevel[]>(new Array(DEPTH).fill([0, 0]));
  const asksRef = useRef<PriceLevel[]>(new Array(DEPTH).fill([0, 0]));
  const cumulativeSizeRef = useRef<{
    bids: number[];
    asks: number[];
  }>({
    bids: new Array(DEPTH).fill(0),
    asks: new Array(DEPTH).fill(0),
  });
  const spreadRef = useRef<{
    spread: number;
    spreadBps: number;
  }>({
    spread: 0,
    spreadBps: 0,
  });

  const onOrderBookUpdate = (bids: PriceLevel[], asks: PriceLevel[]) => {
    bidsRef.current = bids;
    asksRef.current = asks;

    // Calculate spread upfront
    const bestBid = bidsRef.current[0][0];
    const bestAsk = asksRef.current[0][0];
    const spread = bestAsk - bestBid;
    const spreadBps = (spread / bestBid) * 10000;

    spreadRef.current = {
      spread,
      spreadBps,
    };

    // Calculate cumulative sizes
    let bidCumulative = 0;
    let askCumulative = 0;
    for (let i = 0; i < DEPTH; i++) {
      bidCumulative += bidsRef.current[i][1];
      cumulativeSizeRef.current.bids[i] = bidCumulative;
      askCumulative += asksRef.current[i][1];
      cumulativeSizeRef.current.asks[i] = askCumulative;
    }

    refresh({});
  };

  useOrderbook(onOrderBookUpdate);

  return (
    <div className="app-container">
      <h1>Order Book SOL-PERP</h1>
      <table className="orderbook-table">
        <thead>
          <tr>
            <th>Price</th>
            <th>Size</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bids-row">
            <td>{bidsRef.current[9][0].toFixed(2)}</td>
            <td>{bidsRef.current[9][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[9].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[8][0].toFixed(2)}</td>
            <td>{bidsRef.current[8][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[8].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[7][0].toFixed(2)}</td>
            <td>{bidsRef.current[7][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[7].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[6][0].toFixed(2)}</td>
            <td>{bidsRef.current[6][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[6].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[5][0].toFixed(2)}</td>
            <td>{bidsRef.current[5][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[5].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[4][0].toFixed(2)}</td>
            <td>{bidsRef.current[4][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[4].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[3][0].toFixed(2)}</td>
            <td>{bidsRef.current[3][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[3].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[2][0].toFixed(2)}</td>
            <td>{bidsRef.current[2][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[2].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[1][0].toFixed(2)}</td>
            <td>{bidsRef.current[1][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[1].toFixed(2)}</td>
          </tr>
          <tr className="bids-row">
            <td>{bidsRef.current[0][0].toFixed(2)}</td>
            <td>{bidsRef.current[0][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.bids[0].toFixed(2)}</td>
          </tr>
          <tr className="spread-divider">
            <td colSpan={3}>
              Spread {spreadRef.current.spread.toFixed(2)} [
              {spreadRef.current.spreadBps.toFixed(2)} bps]
            </td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[0][0].toFixed(2)}</td>
            <td>{asksRef.current[0][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[0].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[1][0].toFixed(2)}</td>
            <td>{asksRef.current[1][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[1].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[2][0].toFixed(2)}</td>
            <td>{asksRef.current[2][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[2].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[3][0].toFixed(2)}</td>
            <td>{asksRef.current[3][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[3].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[4][0].toFixed(2)}</td>
            <td>{asksRef.current[4][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[4].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[5][0].toFixed(2)}</td>
            <td>{asksRef.current[5][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[5].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[6][0].toFixed(2)}</td>
            <td>{asksRef.current[6][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[6].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[7][0].toFixed(2)}</td>
            <td>{asksRef.current[7][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[7].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[8][0].toFixed(2)}</td>
            <td>{asksRef.current[8][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[8].toFixed(2)}</td>
          </tr>
          <tr className="asks-row">
            <td>{asksRef.current[9][0].toFixed(2)}</td>
            <td>{asksRef.current[9][1].toFixed(2)}</td>
            <td>{cumulativeSizeRef.current.asks[9].toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;
