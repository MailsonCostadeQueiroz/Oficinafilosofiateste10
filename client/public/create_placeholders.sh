#!/bin/bash

# Criar SVG placeholders para as imagens
cat > filosofia.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1e40af;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="100" fill="url(#grad1)"/>
  <text x="100" y="100" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">FILOSOFIA</text>
</svg>
SVG

cat > símbolo.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#6d28d9;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="100" fill="url(#grad2)"/>
  <text x="100" y="100" font-size="48" text-anchor="middle" dominant-baseline="middle">Φ</text>
</svg>
SVG

cat > mosaico1.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ec4899;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#be185d;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#grad3)"/>
  <text x="100" y="100" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">Sensibilização</text>
</svg>
SVG

cat > mosaico2.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f59e0b;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#d97706;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#grad4)"/>
  <text x="100" y="100" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">Problematização</text>
</svg>
SVG

cat > mosaico3.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#047857;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#grad5)"/>
  <text x="100" y="100" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">Investigação</text>
</svg>
SVG

cat > mosaico4.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0891b2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#grad6)"/>
  <text x="100" y="100" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">Conceituação</text>
</svg>
SVG

cat > mosaico5.jpeg << 'SVG'
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <linearGradient id="grad7" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4f46e5;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" fill="url(#grad7)"/>
  <text x="100" y="100" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">Reflexão</text>
</svg>
SVG

echo "Placeholders criados com sucesso!"
