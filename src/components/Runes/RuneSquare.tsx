import { Tooltip } from 'antd';
import { DIFFICULTIES, type TDifficulty } from 'global.types';
import { runes, type IRuneInfo } from './runeInfo';
import styles from './Runes.module.scss';

const runeImages = import.meta.glob<string>('assets/runes/*.png', { eager: true, import: 'default' });

const DIFFICULTY_BADGES: Record<TDifficulty, { abbreviation: string; className: string }> = {
  Normal: { abbreviation: 'N', className: styles.normal },
  Nightmare: { abbreviation: 'NM', className: styles.nightmare },
  Hell: { abbreviation: 'H', className: styles.hell },
};

const tooltipTitle = (rune: IRuneInfo, index: number) => {
  if (!rune.upConvertCost) return null;
  let title = `${rune.upConvertCost.toString()}x ${rune.name}`;

  if (rune.additionalCost) {
    title += ` + ${rune.additionalCost}`;
  }

  title += ` -> ${runes[index + 1].name}`
  return title;
};

interface IDifficultyBadgesProps {
  drops?: TDifficulty[];
  selected: TDifficulty[];
  className: string;
}

// Each difficulty keeps a fixed row so a badge's position always means the same thing
const DifficultyBadges = ({ drops, selected, className }: IDifficultyBadgesProps) => (
  <div className={`${styles.badges} ${className}`}>
    {DIFFICULTIES.map((difficulty, index) =>
      selected.includes(difficulty) && drops?.includes(difficulty) && (
        <span
          key={difficulty}
          className={`${styles.badge} ${DIFFICULTY_BADGES[difficulty].className}`}
          style={{ gridRow: index + 1 }}
        >
          {DIFFICULTY_BADGES[difficulty].abbreviation}
        </span>
      )
    )}
  </div>
);

interface IRuneSquareProps {
  rune: IRuneInfo;
  countessSelection: TDifficulty[];
  hellforgeSelection: TDifficulty[];
  index: number;
}

export const RuneSquare = ({ rune, countessSelection, hellforgeSelection, index }: IRuneSquareProps) => (
  <Tooltip title={tooltipTitle(rune, index)}>
    <div
      className={styles.square}
      style={{ backgroundImage: `url(${runeImages[`/src/assets/runes/${rune.name}.png`]})` }}
    >
      <DifficultyBadges drops={rune.isCountessDrop} selected={countessSelection} className={styles.countess} />
      <DifficultyBadges drops={rune.isHellforgeDrop} selected={hellforgeSelection} className={styles.hellforge} />
      <span className={styles.name}>{index+1} {rune.name}</span>
    </div>
  </Tooltip>
);
