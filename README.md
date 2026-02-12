# Bullet Orderbook Take Home Assignment

- I tried to minimise the allocations - initialised arrays to fixed size and contained numbers so they do not get reallocated and copied when they are updated.
- not taken into account tick size
- Did not add depth bars
- unit tests would help flush out bugs particularly in useOrderBook.ts
- a test using the react Profiling tools would be useful to check for unnecessary re-renders and allocations

## To run the app:
- `pnpm install`
- `pnpm start`
