"use client";

import type { ComponentType } from "react";
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { SendIcon } from "@/components/animate-ui/icons/send";
import { MessageCircleIcon } from "@/components/animate-ui/icons/message-circle";
import { Layers2Icon } from "@/components/animate-ui/icons/layers-2";
import { CompassIcon } from "@/components/animate-ui/icons/compass";
import { StarIcon } from "@/components/animate-ui/icons/star";
import { TerminalIcon } from "@/components/animate-ui/icons/terminal";
import { CopyIcon } from "@/components/animate-ui/icons/copy";
import { ClockIcon } from "@/components/animate-ui/icons/clock";
import { SettingsIcon } from "@/components/animate-ui/icons/settings";
import { CheckIcon } from "@/components/animate-ui/icons/check";
import { ListIcon } from "@/components/animate-ui/icons/list";
import { PaintbrushIcon } from "@/components/animate-ui/icons/paintbrush";
import { SquareArrowOutUpRightIcon } from "@/components/animate-ui/icons/square-arrow-out-up-right";

/** Icon tiles read left-to-right, top-to-bottom as the "knowledge should
 * travel" idea: notice it → send it → talk about it → organize it → layer
 * it into the system → find direction → the good idea → confirm it →
 * build it → pass it on. Row 2 deliberately runs one tile longer than
 * rows 1 and 3 — an uneven grid, not a uniform one. */
const TILES = [
  { x: 100, y: 97, Icon: ListIcon, color: "text-forest-black" },
  { x: 195, y: 97, Icon: ClockIcon, color: "text-jade" },
  { x: 287, y: 97, Icon: SendIcon, color: "text-jade" },
  { x: 379, y: 97, Icon: MessageCircleIcon, color: "text-forest-black" },

  { x: 100, y: 193, Icon: SquareArrowOutUpRightIcon, color: "text-jade" },
  { x: 195, y: 193, Icon: SettingsIcon, color: "text-forest-black" },
  { x: 287, y: 193, Icon: Layers2Icon, color: "text-jade" },
  { x: 379, y: 193, Icon: CompassIcon, color: "text-forest-black" },
  { x: 471, y: 193, Icon: StarIcon, color: "text-jade" },

  { x: 100, y: 289, Icon: PaintbrushIcon, color: "text-forest-black" },
  { x: 195, y: 289, Icon: CheckIcon, color: "text-jade" },
  { x: 287, y: 289, Icon: TerminalIcon, color: "text-forest-black" },
  { x: 379, y: 289, Icon: CopyIcon, color: "text-jade" },
] satisfies { x: number; y: number; Icon: ComponentType<{ size?: number }>; color: string }[];

/** Faded ghost box now opens each row — leftmost, "continuing off-canvas"
 * — instead of sitting mid-row. */
const GHOST_BOXES = [
  { x: 8, y: 97 },
  { x: 8, y: 193 },
  { x: 8, y: 289 },
];

/** Rows of feature tiles connected by flowing dashed lanes — extracted
 * from the tile-lanes mockup, icons swapped for the animate-ui set so
 * they resonate with whatever copy this sits beside. */
export default function TileLanes() {
  return (
    <svg
      viewBox="0 0 640 430"
      role="img"
      aria-label="Rows of feature tiles connected by flowing lanes"
      className="h-auto w-full max-w-[640px] overflow-visible"
    >
      <defs>
        <filter id="tileShadow" x="-80%" y="-80%" width="260%" height="260%">
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#8A9A94" floodOpacity="0.16" />
          <feDropShadow dx="2" dy="10" stdDeviation="15" floodColor="#7E8F89" floodOpacity="0.22" />
        </filter>
        <linearGradient id="laneFade" gradientUnits="userSpaceOnUse" x1="3" y1="0" x2="548" y2="0">
          <stop offset="0" stopColor="#128561" stopOpacity="0" />
          <stop offset=".18" stopColor="#128561" stopOpacity=".22" />
          <stop offset=".45" stopColor="#128561" stopOpacity=".5" />
          <stop offset="1" stopColor="#128561" stopOpacity=".72" />
        </linearGradient>

        <linearGradient id="boxFadeGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="95" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="boxFade">
          <rect x="0" y="0" width="640" height="430" fill="url(#boxFadeGrad)" />
        </mask>

        <marker id="tip" viewBox="0 0 8 8" refX="6.2" refY="4" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
          <path
            d="M1.4 1.2 L6.4 4 L1.4 6.8"
            fill="none"
            stroke="#128561"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {/* lanes: above row 1, between rows, below row 3 — the middle two
          run wider than the outer two, matching row 2's extra tile. */}
      <g
        fill="none"
        stroke="url(#laneFade)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="0.5 5.5"
        markerEnd="url(#tip)"
      >
        <path d="M3 84  H458" />
        <path d="M3 177 H548" />
        <path d="M3 273 H548" />
        <path d="M3 368 H458" />
      </g>

      <g mask="url(#boxFade)">
        {GHOST_BOXES.map((box) => (
          <g key={`${box.x}-${box.y}`} filter="url(#tileShadow)">
            <rect x={box.x} y={box.y} width="64" height="64" rx="19" fill="#FBFCFB" />
          </g>
        ))}
      </g>

      <g>
        {TILES.map(({ x, y, Icon, color }) => (
          <g key={`${x}-${y}`}>
            <g filter="url(#tileShadow)">
              <rect x={x} y={y} width="64" height="64" rx="19" fill="#fff" />
            </g>
            <foreignObject x={x} y={y} width="64" height="64">
              <div className={`flex h-full w-full items-center justify-center ${color}`}>
                <AnimateIcon animateOnHover>
                  <Icon size={26} />
                </AnimateIcon>
              </div>
            </foreignObject>
          </g>
        ))}
      </g>
    </svg>
  );
}
