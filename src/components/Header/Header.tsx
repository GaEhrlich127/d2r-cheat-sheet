import { SECTION_IDS } from "global.types";

export const Header = () => {
  return (
    <header id={SECTION_IDS.overview}>
      <h1>Diablo 2 Resurrected Cheat Sheet</h1>
      <h2>This is intended to be a quick reference for new D2R players, providing essential information at a glance.</h2>
      <h2>Use the Left Navigation to quickly jump to the different sections.</h2>
      <h2>The scope of this site is to provide concise and essential information for new D2R players, without going into exhaustive detail.</h2>
      <h2>Please request new features by opening issues on the GitHub repository.</h2>
    </header>
  );
};
