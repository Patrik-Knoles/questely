"use client";

import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import countries110m from "world-atlas/countries-110m.json";
import {
  ChoroplethChart,
  ChoroplethFeatureComponent,
  type ChoroplethFeatureProperties,
  ChoroplethTooltip,
  useChoroplethZoom,
} from "@/components/charts/choropleth";

const topology = countries110m as unknown as Topology;
const countries = feature(
  topology,
  topology.objects.countries
) as unknown as FeatureCollection<Geometry, ChoroplethFeatureProperties>;

function ZoomControls() {
  const { zoom } = useChoroplethZoom();
  if (!zoom) return null;

  const btn =
    "flex h-8 w-8 items-center justify-center rounded-md border border-forest/10 bg-white text-forest-black/60 shadow-sm transition hover:border-jade/40 hover:text-jade";

  return (
    <div className="absolute right-4 bottom-4 z-10 flex flex-col gap-1.5">
      <button type="button" aria-label="Zoom in" className={btn} onClick={() => zoom.scale({ scaleX: 1.25, scaleY: 1.25 })}>
        +
      </button>
      <button type="button" aria-label="Zoom out" className={btn} onClick={() => zoom.scale({ scaleX: 0.8, scaleY: 0.8 })}>
        −
      </button>
    </div>
  );
}

/** World choropleth for the About page's Local + International section — real
 * client-facing geography in Questely's jade, instead of the placeholder pin
 * mockup. Hovering a country dims the rest (ChoroplethFeature's built-in
 * behavior) and the tooltip surfaces its name. */
export default function GlobalReachCard() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
      <ChoroplethChart
        data={countries}
        aspectRatio="4 / 3"
        zoomEnabled
        zoomMin={1}
        zoomMax={6}
        center={[10, 20]}
      >
        <ChoroplethFeatureComponent fill="var(--color-jade)" stroke="white" strokeWidth={0.75} fadedOpacity={0.45} />
        <ChoroplethTooltip backgroundColor="white" panelStyle={{ color: "var(--color-forest-black)" }} />
        <ZoomControls />
      </ChoroplethChart>
    </div>
  );
}
