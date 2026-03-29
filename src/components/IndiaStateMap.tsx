import { memo } from "react";

// Approximate center coordinates for each Indian state (for map pin placement)
const stateCoords: Record<string, { x: number; y: number }> = {
  "Madhya Pradesh": { x: 185, y: 240 },
  "Jharkhand": { x: 255, y: 215 },
  "Odisha": { x: 245, y: 260 },
  "Rajasthan": { x: 140, y: 180 },
  "Nagaland": { x: 320, y: 175 },
  "Meghalaya": { x: 300, y: 190 },
  "Mizoram": { x: 310, y: 210 },
  "Arunachal Pradesh": { x: 315, y: 155 },
  "Kerala": { x: 175, y: 370 },
  "Gujarat": { x: 120, y: 220 },
  "Maharashtra": { x: 165, y: 280 },
  "Chhattisgarh": { x: 220, y: 255 },
  "West Bengal": { x: 270, y: 230 },
  "Tamil Nadu": { x: 195, y: 360 },
  "Andhra Pradesh": { x: 200, y: 310 },
  "Telangana": { x: 190, y: 290 },
  "Karnataka": { x: 170, y: 320 },
  "Assam": { x: 300, y: 180 },
  "Tripura": { x: 305, y: 205 },
  "Manipur": { x: 315, y: 195 },
  "Sikkim": { x: 275, y: 185 },
  "Goa": { x: 150, y: 310 },
  "Uttarakhand": { x: 190, y: 140 },
  "Himachal Pradesh": { x: 175, y: 125 },
  "Jammu & Kashmir": { x: 155, y: 95 },
  "Bihar": { x: 250, y: 210 },
  "Uttar Pradesh": { x: 205, y: 190 },
  "Punjab": { x: 155, y: 135 },
  "Haryana": { x: 170, y: 155 },
  "Andaman & Nicobar": { x: 300, y: 350 },
};

interface IndiaStateMapProps {
  highlightState: string;
  className?: string;
}

const IndiaStateMap = memo(({ highlightState, className = "" }: IndiaStateMapProps) => {
  const coords = stateCoords[highlightState];

  return (
    <svg viewBox="0 0 400 430" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* India outline - simplified */}
      <path
        d="M155,70 L175,60 L195,65 L210,55 L215,70 L200,85 L195,100 L210,105 L230,100 
           L250,95 L270,100 L290,110 L310,120 L325,130 L335,145 L340,160 L335,175 
           L325,185 L320,200 L315,215 L305,225 L295,235 L285,245 L275,255 L265,265 
           L255,275 L250,290 L240,300 L230,310 L220,320 L215,335 L210,350 L205,365 
           L195,375 L185,380 L175,375 L170,360 L165,345 L160,330 L155,315 L150,305 
           L145,295 L140,285 L135,275 L130,265 L125,255 L120,245 L115,235 L112,225 
           L110,215 L108,200 L110,190 L115,180 L120,170 L125,160 L130,150 L135,140 
           L140,130 L145,120 L148,110 L150,100 L150,85 L155,70Z"
        fill="hsl(var(--muted))"
        stroke="hsl(var(--border))"
        strokeWidth="1.5"
      />
      
      {/* Northeast region */}
      <path
        d="M270,100 L280,95 L295,100 L310,105 L320,115 L330,125 L335,140 L330,155 
           L325,170 L318,180 L310,190 L305,200 L300,210 L295,215 L285,210 L275,205 
           L268,195 L265,185 L260,175 L258,165 L260,155 L262,145 L265,130 L268,115 L270,100Z"
        fill="hsl(var(--muted))"
        stroke="hsl(var(--border))"
        strokeWidth="1"
      />

      {/* Andaman indicator */}
      <ellipse cx="300" cy="350" rx="12" ry="25" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="1" />

      {/* Highlight pin for selected state */}
      {coords && (
        <>
          {/* Glow circle */}
          <circle cx={coords.x} cy={coords.y} r="18" fill="hsl(var(--primary) / 0.2)" />
          <circle cx={coords.x} cy={coords.y} r="10" fill="hsl(var(--primary) / 0.4)" />
          {/* Pin */}
          <circle cx={coords.x} cy={coords.y} r="6" fill="hsl(var(--primary))" stroke="hsl(var(--primary-foreground))" strokeWidth="2" />
          {/* Label */}
          <text
            x={coords.x}
            y={coords.y - 22}
            textAnchor="middle"
            fill="hsl(var(--primary))"
            fontSize="11"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            {highlightState}
          </text>
        </>
      )}

      {/* Other state dots */}
      {Object.entries(stateCoords).map(([name, pos]) => {
        if (name === highlightState) return null;
        return (
          <circle
            key={name}
            cx={pos.x}
            cy={pos.y}
            r="2.5"
            fill="hsl(var(--muted-foreground) / 0.4)"
          />
        );
      })}
    </svg>
  );
});

IndiaStateMap.displayName = "IndiaStateMap";

export default IndiaStateMap;
