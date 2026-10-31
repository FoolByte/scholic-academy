import {
  Bot,
  BookOpen,
  Code,
  Cpu,
  Globe,
  GraduationCap,
  Heart,
  HeartHandshake,
  Layers,
  Lightbulb,
  Microscope,
  MonitorPlay,
  Palette,
  Rocket,
  Settings,
  ShieldCheck,
  Star,
  Terminal,
  Trophy,
  Users,
  Wifi,
  type LucideIcon,
} from 'lucide-react'

const icons = {
  'graduation-cap': { label: 'Pendidikan (Graduation Cap)', icon: GraduationCap },
  terminal: { label: 'Koding (Terminal)', icon: Terminal },
  handshake: { label: 'Karakter (Handshake)', icon: HeartHandshake },
  monitor: { label: 'Fasilitas (Monitor)', icon: MonitorPlay },
  code: { label: 'Code', icon: Code },
  cpu: { label: 'CPU / Robotics', icon: Cpu },
  users: { label: 'Users', icon: Users },
  'book-open': { label: 'Book', icon: BookOpen },
  rocket: { label: 'Rocket', icon: Rocket },
  'shield-check': { label: 'Shield', icon: ShieldCheck },
  globe: { label: 'Globe', icon: Globe },
  lightbulb: { label: 'Lightbulb', icon: Lightbulb },
  layers: { label: 'Layers', icon: Layers },
  settings: { label: 'Settings', icon: Settings },
  star: { label: 'Star', icon: Star },
  heart: { label: 'Heart', icon: Heart },
  bot: { label: 'Bot', icon: Bot },
  wifi: { label: 'Wifi', icon: Wifi },
  trophy: { label: 'Trophy', icon: Trophy },
  microscope: { label: 'Microscope', icon: Microscope },
  palette: { label: 'Palette', icon: Palette },
} satisfies Record<string, { label: string; icon: LucideIcon }>

export type IconName = keyof typeof icons

// Opsi untuk select field Payload (validasi value tetap dari sini)
export const iconOptions = Object.entries(icons).map(([value, { label }]) => ({
  label,
  value,
}))

// Mapping value Payload -> komponen ikon React
export const IconMap: Record<string, LucideIcon> = Object.fromEntries(
  Object.entries(icons).map(([value, { icon }]) => [value, icon]),
)
