import {
    Palette,
    RefreshCw,
    ShoppingCart,
    Sparkles,
    Wrench,
    type LucideIcon,
} from "lucide-react"

export const iconMap: Record<string, LucideIcon> = {
    palette: Palette,
    refreshCw: RefreshCw,
    shoppingCart: ShoppingCart,
    sparkles: Sparkles,
    wrench: Wrench,
}

export function getIcon(iconName: string): LucideIcon {
    return iconMap[iconName] || Palette
}
