/* Hero backdrop: the hospital rests on a bank of clouds that meets the white contact strip. */

type Puff = [x: number, y: number, r: number];

const far: Puff[] = [[120, 520, 78], [215, 440, 108], [345, 372, 132], [490, 384, 126], [612, 446, 104], [700, 524, 76]];
const near: Puff[] = [
  [-860, 812, 60], [-770, 800, 72], [-670, 812, 58], [-560, 820, 50], [-450, 806, 68], [-350, 814, 58], [-245, 816, 58],
  [-145, 786, 72], [-40, 738, 84], [70, 664, 96], [190, 632, 104], [330, 622, 108], [480, 626, 108], [620, 640, 102],
  [740, 676, 90], [845, 730, 80], [945, 780, 66], [1045, 790, 74], [1150, 812, 58],
];
const small: Puff[][] = [
  [[318, 172, 24], [354, 156, 35], [394, 170, 27]],
  [[742, 214, 24], [778, 196, 36], [820, 212, 27]],
];

const puffs = (list: Puff[]) => list.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />);

export function Clouds() {
  return (
    <svg className="clouds" viewBox="0 0 800 800" aria-hidden="true">
      <g className="cloud-far">{puffs(far)}<rect x="120" y="520" width="580" height="280" /></g>
      {small.map((list, i) => (
        <g key={i} className="cloud-small">
          {puffs(list)}
          <rect x={list[0][0]} y={list[2][1]} width={list[2][0] - list[0][0]} height={list[2][2]} />
        </g>
      ))}
      <g className="cloud-near">{puffs(near)}<rect x="-40" y="690" width="885" height="200" /><rect x="-1600" y="810" width="4000" height="1200" /></g>
    </svg>
  );
}
