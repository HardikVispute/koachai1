"use client";

import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

interface MathDisplayProps {
  math: string;
  block?: boolean;
  className?: string;
}

export function MathDisplay({ math, block = false, className }: MathDisplayProps) {
  if (block) {
    return (
      <div className={className}>
        <BlockMath math={math} />
      </div>
    );
  }
  return <InlineMath math={math} />;
}

// Sample JEE-level formulas for demonstration
export const sampleFormulas = {
  physics: {
    projectileMotion: "R = \\frac{u^2 \\sin 2\\theta}{g}",
    kineticEnergy: "KE = \\frac{1}{2}mv^2",
    electromagneticForce: "F = qvB\\sin\\theta",
    waveEquation: "y = A\\sin(kx - \\omega t)",
    refractiveIndex: "n = \\frac{c}{v} = \\frac{\\sin i}{\\sin r}",
  },
  chemistry: {
    idealGas: "PV = nRT",
    gibbsFreeEnergy: "\\Delta G = \\Delta H - T\\Delta S",
    nernstEquation: "E = E^0 - \\frac{RT}{nF}\\ln Q",
    rateConstant: "k = Ae^{-E_a/RT}",
  },
  mathematics: {
    quadratic: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
    derivative: "\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)",
    integration: "\\int e^x dx = e^x + C",
    binomial: "(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k}b^k",
    eulerFormula: "e^{i\\theta} = \\cos\\theta + i\\sin\\theta",
  },
};
