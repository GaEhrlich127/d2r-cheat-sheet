import { useState } from 'react';
import { Breakpoints } from 'components/Breakpoints/Breakpoints';
import { classBreakpoints } from 'components/Breakpoints/BreakpointInfo';
import { Runes } from 'components/Runes/Runes'
import { Header } from 'components/Header/Header';
import { Navigation } from 'components/Navigation/Navigation';
import type { TClasses } from 'global.types';
import styles from './App.module.scss'
import { Items } from 'components/Items/Items';

const App = () => {
  const [activeClass, setActiveClass] = useState<TClasses>(classBreakpoints[0].name);

  return (
    <div className={styles.layout}>
      <Navigation onSelectClass={setActiveClass} />
      <div className={styles.center}>
        <Header />
        <Runes />
        <Breakpoints activeClass={activeClass} onClassChange={setActiveClass} />
        <Items />
      </div>
    </div>
  )
};

export default App;
