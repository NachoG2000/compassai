"use client";

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface AnimatedSubscribeButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function AnimatedSubscribeButton({ className, children }: AnimatedSubscribeButtonProps) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <Button
      className={cn(
        "relative transition-all duration-300 transform hover:scale-105",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={cn(
        "transition-all duration-300",
        isHovered ? "opacity-100" : "opacity-100"
      )}>
        {children}
      </span>
    </Button>
  )
}
