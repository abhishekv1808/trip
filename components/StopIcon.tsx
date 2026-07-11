"use client";

import {
  Droplets,
  Mountain,
  Coffee,
  Landmark,
  Eye,
  Waves,
  Footprints,
  Bus,
  Hotel,
  UtensilsCrossed,
  Bike,
} from "lucide-react";

type StopIconType =
  | "waterfall"
  | "mountain"
  | "coffee"
  | "temple"
  | "viewpoint"
  | "lake"
  | "trek"
  | "bus"
  | "hotel"
  | "food"
  | "bike"
  | undefined;

interface StopIconProps {
  type: StopIconType;
  className?: string;
}

const iconMap = {
  waterfall: Droplets,
  mountain: Mountain,
  coffee: Coffee,
  temple: Landmark,
  viewpoint: Eye,
  lake: Waves,
  trek: Footprints,
  bus: Bus,
  hotel: Hotel,
  food: UtensilsCrossed,
  bike: Bike,
};

export default function StopIcon({ type, className }: StopIconProps) {
  const Icon = type ? iconMap[type] : Mountain;
  return <Icon className={className} />;
}
