import { useEffect, useRef } from 'react';
import { Season } from '../utils/calendar';

const accessories = {
  winter: [
    '   rrrww ', '  rrrrww ', ' rrrrr   ', 'rrrrrrr  ', 'wwwwwwww ',
  ],
  easter: [
    'ww   ww  ', 'wpw wpw  ', 'wpw wpw  ', ' ww ww   ', '  www    ',
  ],
  summer: [
    'yyyyy    ', 'ybbby    ', 'yyyyyy   ', 'yyyyyyyy ',
  ],
  halloween: [
    '    v    ', '   vv    ', '  vvv    ', '  vvvv   ', ' vvyyv   ', 'vvvvvvvvv',
  ],
};
const colors: Record<string, string> = {
  r: '#ec555a', w: '#f6fafb', p: '#f6a6bc', y: '#efc369', b: '#258e91', v: '#9863c4',
};

export function drawAccessory(ctx: CanvasRenderingContext2D, season: Season, x: number, baseY: number) {
  if (season === 'default') return;
  const rows = accessories[season];
  rows.forEach((row, y) => [...row].forEach((color, i) => {
    if (color === ' ') return;
    ctx.fillStyle = colors[color];
    ctx.fillRect(x + i, baseY - rows.length + y, 1, 1);
  }));
}

export function SeasonalAvatar({ season }: { season: Season }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 15, 20);
    ctx.fillStyle = '#e4eceb';
    ctx.fillRect(3, 9, 8, 8);
    ctx.fillRect(4, 8, 6, 10);
    ctx.fillStyle = '#87aaae';
    ctx.fillRect(4, 17, 6, 1);
    ctx.fillStyle = '#0a1638';
    ctx.fillRect(6, 11, 1, 2);
    ctx.fillRect(9, 11, 1, 2);
    drawAccessory(ctx, season, 3, 9);
  }, [season]);
  return <canvas width={15} height={20} ref={ref} aria-hidden="true" className="pixelated w-[30px] h-10 shrink-0" />;
}
