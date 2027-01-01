import { useState } from "react";

export function useHover() {
    const [isHover, setIsHovered] = useState(false);

    return {
        isHover,
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false)
    };
}