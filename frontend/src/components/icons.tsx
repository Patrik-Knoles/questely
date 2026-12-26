"use client";

/** Thin re-export shims over animate-ui's icon set (motion/react-driven,
 * animate on hover/tap/view) — replaces the old hand-rolled static SVGs.
 * Keeps the original IconX names/props so every existing call site
 * (nav, footer, pricing, about, contact...) needed no changes. */
import type { ComponentProps } from "react";
import { PaintbrushIcon } from "@/components/animate-ui/icons/paintbrush";
import { SendIcon } from "@/components/animate-ui/icons/send";
import { HammerIcon } from "@/components/animate-ui/icons/hammer";
import { GaugeIcon } from "@/components/animate-ui/icons/gauge";
import { SettingsIcon } from "@/components/animate-ui/icons/settings";
import { Layers2Icon } from "@/components/animate-ui/icons/layers-2";
import { StarIcon } from "@/components/animate-ui/icons/star";
import { MessageCircleIcon } from "@/components/animate-ui/icons/message-circle";
import { CheckIcon } from "@/components/animate-ui/icons/check";
import { SquareXIcon } from "@/components/animate-ui/icons/square-x";
import { CopyIcon } from "@/components/animate-ui/icons/copy";
import { MenuIcon } from "@/components/animate-ui/icons/menu";
import { XIcon } from "@/components/animate-ui/icons/x";
import { ClockIcon } from "@/components/animate-ui/icons/clock";
import { ListIcon } from "@/components/animate-ui/icons/list";
import { CompassIcon } from "@/components/animate-ui/icons/compass";
import { TerminalIcon } from "@/components/animate-ui/icons/terminal";

export function IconPalette(props: ComponentProps<typeof PaintbrushIcon>) {
  return <PaintbrushIcon size={20} {...props} />;
}

export function IconLaunch(props: ComponentProps<typeof SendIcon>) {
  return <SendIcon size={20} {...props} />;
}

export function IconBuild(props: ComponentProps<typeof HammerIcon>) {
  return <HammerIcon size={20} {...props} />;
}

export function IconBolt(props: ComponentProps<typeof GaugeIcon>) {
  return <GaugeIcon size={20} {...props} />;
}

export function IconWrench(props: ComponentProps<typeof SettingsIcon>) {
  return <SettingsIcon size={20} {...props} />;
}

export function IconFolder(props: ComponentProps<typeof Layers2Icon>) {
  return <Layers2Icon size={20} {...props} />;
}

export function IconCrown(props: ComponentProps<typeof StarIcon>) {
  return <StarIcon size={20} {...props} />;
}

export function IconChat(props: ComponentProps<typeof MessageCircleIcon>) {
  return <MessageCircleIcon size={20} {...props} />;
}

export function IconCheck(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon size={16} {...props} />;
}

export function IconDash(props: ComponentProps<typeof SquareXIcon>) {
  return <SquareXIcon size={16} {...props} />;
}

export function IconRocket(props: ComponentProps<typeof SendIcon>) {
  return <SendIcon size={20} {...props} />;
}

export function IconClipboard(props: ComponentProps<typeof CopyIcon>) {
  return <CopyIcon size={20} {...props} />;
}

export function IconMenu(props: ComponentProps<typeof MenuIcon>) {
  return <MenuIcon size={20} {...props} />;
}

export function IconClose(props: ComponentProps<typeof XIcon>) {
  return <XIcon size={20} {...props} />;
}

export function IconClock(props: ComponentProps<typeof ClockIcon>) {
  return <ClockIcon size={20} {...props} />;
}

export function IconList(props: ComponentProps<typeof ListIcon>) {
  return <ListIcon size={20} {...props} />;
}

export function IconGlobe(props: ComponentProps<typeof CompassIcon>) {
  return <CompassIcon size={20} {...props} />;
}

export function IconTerminal(props: ComponentProps<typeof TerminalIcon>) {
  return <TerminalIcon size={20} {...props} />;
}
