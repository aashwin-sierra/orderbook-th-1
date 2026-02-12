# Bullet Orderbook Take Home Assignment

## ✅ Completed Task List

### Core Requirements
- [x] **Display real-time order book for SOL-PERP**
- [x] **Show bids and asks with price and size**
- [x] **Show the spread**
- [x] **Show total size across all orders on both sides**

### Performance & Resilience
- [x] **Minimized allocations** - Fixed-size arrays with contained numbers
- [x] **WebSocket integration** - Real-time snapshot and delta updates
- [x] **Ref-based state management** - Avoids unnecessary re-renders
- [x] **Sequence number tracking** - Ensures deltas are applied in order

### Not Implemented
- [ ] Tick size handling
- [ ] Depth bars visualization
- [ ] Unit tests for `useOrderbook.ts`
- [ ] React Profiling tests for re-renders/allocations
---

## Notes

- I tried to minimise the allocations - initialised arrays to fixed size and contained numbers so they do not get reallocated and copied when they are updated.
- not taken into account tick size
- Did not add depth bars
- unit tests would help flush out bugs particularly in useOrderBook.ts
- a test using the react Profiling tools would be useful to check for unnecessary re-renders and allocations

## To run the app:
- `pnpm install`
- `pnpm dev`
