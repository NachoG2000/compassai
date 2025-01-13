"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

export interface PricingFeature {
    name: string;
    included: boolean;
}

export interface PricingTier {
    name: string;
    originalPrice?: number;
    price: number;
    discount?: string;
    description: string;
    features: PricingFeature[];
    highlight?: boolean;
    cta?: {
        text: string;
        href?: string;
        onClick?: () => void;
    };
}

export interface PricingCardsProps extends React.HTMLAttributes<HTMLDivElement> {
    tiers: PricingTier[];
    containerClassName?: string;
}

export function PricingCards({
    tiers,
    className,
    containerClassName,
    ...props
}: PricingCardsProps) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('es-AR', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className={cn("w-full max-w-5xl mx-auto", containerClassName)} {...props}>
            <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-8", className)}>
                {tiers.map((tier) => (
                    <div
                        key={tier.name}
                        className={cn(
                            "relative rounded-2xl p-8 bg-white border-neutral-200",
                            "border hover:shadow-lg transition-all duration-200"
                        )}
                    >
                        <div className="flex flex-col h-full">
                            <div className="space-y-6 flex-grow">
                                <div>
                                    <h3 className="text-2xl font-bold">{tier.name}</h3>
                                    <p className="text-muted-foreground mt-2">{tier.description}</p>
                                </div>

                                <div className="flex items-baseline gap-2">
                                    {tier.originalPrice && (
                                        <span className="text-xl line-through text-muted-foreground">
                                            ${formatPrice(tier.originalPrice)}
                                        </span>
                                    )}
                                    <span className="text-4xl font-bold">
                                        ${formatPrice(tier.price)}
                                    </span>
                                    {tier.discount && (
                                        <span className="text-sm text-green-600 font-medium">
                                            ({tier.discount})
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    {tier.features.map((feature, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <CheckIcon className="h-5 w-5 text-green-500" />
                                            <span className="text-sm text-neutral-600">
                                                {feature.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {tier.cta && (
                                <div className="mt-8">
                                    <Button
                                        className="w-full"
                                        size="lg"
                                        variant={tier.price === 0 ? "outline" : "default"}
                                        onClick={tier.cta.onClick}
                                        asChild={Boolean(tier.cta.href)}
                                    >
                                        {tier.cta.href ? (
                                            <a href={tier.cta.href}>{tier.cta.text}</a>
                                        ) : (
                                            tier.cta.text
                                        )}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
} 