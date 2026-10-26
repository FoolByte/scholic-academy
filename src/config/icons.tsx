import { GraduationCap, Terminal, HeartHandshake, MonitorPlay } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// Opsi untuk select field di Payload CMS admin panel
export const iconOptions = [
  { label: 'Pendidikan (Graduation Cap)', value: 'graduation-cap' },
  { label: 'Koding (Terminal)', value: 'terminal' },
  { label: 'Karakter (Handshake)', value: 'handshake' },
  { label: 'Fasilitas (Monitor)', value: 'monitor' },
]

// Mapping string value dari Payload ke komponen Ikon React
export const IconMap: Record<string, LucideIcon> = {
  'graduation-cap': GraduationCap,
  terminal: Terminal,
  handshake: HeartHandshake,
  monitor: MonitorPlay,
}
