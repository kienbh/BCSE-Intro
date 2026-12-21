import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Award, Blocks, BookMarked, BookOpen, Bot, Brain, Briefcase, Building, CircuitBoard, Cloud,
  Code, Code2, Compass, Cpu, Ear, FileCheck, FlaskConical, Gamepad2, GitBranch, Globe,
  GraduationCap, Heart, HeartPulse, HelpCircle, Landmark, Layers, Leaf, Library, Lightbulb,
  LineChart, Microscope, Monitor, Network, Printer, Rocket, Shield, ShieldCheck, Sparkles,
  Sprout, TrendingUp, Trophy, UserCog, Users, Wrench, Zap,
} from "lucide-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type IconCmp = React.ComponentType<{ className?: string; strokeWidth?: number | string }>;

/**
 * Bảng icon TƯỜNG MINH (12/2026): trước đây `import * as LucideIcons` kéo cả ~1.500 icon
 * (~200 kB JS) vào mọi trang. Thêm icon mới cho data/* → khai báo ở đây.
 */
const ICONS: Record<string, IconCmp> = {
  Award, Blocks, BookMarked, BookOpen, Bot, Brain, Briefcase, Building, CircuitBoard, Cloud,
  Code, Code2, Compass, Cpu, Ear, FileCheck, FlaskConical, Gamepad2, GitBranch, Globe,
  GraduationCap, Heart, HeartPulse, HelpCircle, Landmark, Layers, Leaf, Library, Lightbulb,
  LineChart, Microscope, Monitor, Network, Printer, Rocket, Shield, ShieldCheck, Sparkles,
  Sprout, TrendingUp, Trophy, UserCog, Users, Wrench, Zap,
};

export function getIcon(name: string): IconCmp {
  return ICONS[name] || HelpCircle;
}
