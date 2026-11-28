import { config } from "../config";
import type { Stats } from "../data/eventBuffer";
import { RateGauge } from "./Gauge";
import { Panel } from "./Panel";

const fmt = (n: number) => n.toLocaleString("en-US");

const SAMPLE_PCT = `${Number((config.producerSampleRate * 100).toFixed(1))}%`;
const SCALE_UP = Math.round(1 / config.producerSampleRate);

/** The headline figure. Counts from when the page was opened: nothing is
 *  persisted and there is no server-side aggregate to ask, so "today" would
 *  have been a claim the number could not back — it resets on every reload.
 *
 *  Both numbers here are a sample, and people read them as Sentry's total
 *  volume unless told otherwise, so the card says so in plain words. The
 *  multiplier is a floor: events without a locatable IP, the backend's rate cap
 *  and UDP loss all drop more on the way. */
export function TotalsPanel({ cols, stats }: { cols: number; stats: Stats | null }) {
  const w = cols - 4;
  const rule = <div className="rule">{"─".repeat(Math.max(0, w))}</div>;

  return (
    <Panel cols={cols}>
      <div className="big">{fmt(stats?.total ?? 0)}</div>
      <div className="row faint">SAMPLED EVENTS SINCE PAGE OPENED</div>
      {rule}
      <RateGauge value={stats?.eventsPerSecond ?? 0} cols={w} />
      {rule}
      <div className="row dim">{`A ~${SAMPLE_PCT} SAMPLE OF SENTRY ERROR EVENTS`}</div>
      <div className="row faint">{`REAL VOLUME IS AT LEAST ${SCALE_UP}× THIS`}</div>
    </Panel>
  );
}
