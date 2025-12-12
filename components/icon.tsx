'use client';

import { getIcon } from '@/lib/icon-map';
import { LucideIcon } from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const IconComponent: LucideIcon = getIcon(name);
  return <IconComponent className={className} />;
}
