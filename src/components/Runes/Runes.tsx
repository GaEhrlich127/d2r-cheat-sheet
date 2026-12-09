import { useState } from 'react';
import { Divider, Flex, Select } from 'antd';
import { DIFFICULTIES, SECTION_IDS, type TDifficulty } from 'global.types';
import { runes } from './runeInfo';
import { RuneSquare } from './RuneSquare';
import styles from './Runes.module.scss';

const difficultyOptions = DIFFICULTIES.map(difficulty => ({ label: difficulty, value: difficulty }));

export const Runes = () => {
  const [countessSelection, setCountessSelection] = useState<TDifficulty[]>([]);
  const [hellforgeSelection, setHellforgeSelection] = useState<TDifficulty[]>([]);

  const renderRunes = (start: number, end: number) =>
    runes.slice(start, end).map((rune, index) => (
      <RuneSquare
        key={rune.name}
        rune={rune}
        index={start + index}
        countessSelection={countessSelection}
        hellforgeSelection={hellforgeSelection}
      />
    ));

  return (
    <>
    <Divider> <h2 id={SECTION_IDS.runes}>Runes - use the selectors to highlight drops from the Countess and Hellforge</h2> </Divider>
      <div className={styles.container}>
        <div className={styles.selectors}>
          <div className={styles.col}>
            <span>Countess: </span>
            <Select
              placeholder="Highlight Countess drops"
              mode="multiple"
              allowClear
              prefix={<span className={`${styles.swatch} ${styles.countess}`} />}
              options={difficultyOptions}
              value={countessSelection}
              onChange={setCountessSelection}
              className={styles.select}
            />
          </div>

          <div className={styles.col}>
            <span>Hellforge: </span>
            <Select
              placeholder="Highlight Hellforge drops"
              mode="multiple"
              allowClear
              prefix={<span className={`${styles.swatch} ${styles.hellforge}`} />}
              options={difficultyOptions}
              value={hellforgeSelection}
              onChange={setHellforgeSelection}
              className={styles.select}
            />
          </div>
        </div>

        Hover over a rune to see what is needed to upgrade it to the next tier.
        <Flex vertical gap="small" className={styles.grid}>
          <Flex gap="small">{renderRunes(0, 9)}</Flex>
          <Flex gap="small">{renderRunes(9, 18)}</Flex>
          <Flex gap="small">{renderRunes(18, 27)}</Flex>
          <Flex justify="space-between">
            <Flex gap="small">{renderRunes(27, 29)}</Flex>
            <Flex gap="small">{renderRunes(29, 31)}</Flex>
          </Flex>
          <Flex justify="space-between">{renderRunes(31, 33)}</Flex>
        </Flex>
      </div>
    </>
  );
};
