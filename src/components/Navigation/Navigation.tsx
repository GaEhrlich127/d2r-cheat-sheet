import { Menu, type MenuProps } from "antd";
import { SECTION_IDS, type TClasses } from "global.types";
import { classBreakpoints } from "components/Breakpoints/BreakpointInfo";
import styles from "./Navigation.module.scss";

interface INavigationProps {
  onSelectClass: (name: TClasses) => void;
};

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const items: MenuProps["items"] = [
  { key: SECTION_IDS.overview, label: "Overview" },
  {
    key: SECTION_IDS.runes,
    label: "Runes"
  },
  {
    key: SECTION_IDS.breakpoints,
    label: "Breakpoints",
    children: classBreakpoints.map(({ name }) => ({ key: name, label: name })),
  },
  {
    key: SECTION_IDS.items,
    label: "Items",
  },
];

export const Navigation = ({ onSelectClass }: INavigationProps) => {
  const onClick: MenuProps["onClick"] = ({ key }) => {
    const classItem = classBreakpoints.find(({ name }) => name === key);

    if (classItem) {
      onSelectClass(classItem.name);
      scrollToSection(SECTION_IDS.breakpoints);
    } else {
      scrollToSection(key);
    }
  };

  return (
    <nav className={styles.nav}>
      <Menu mode="inline" items={items} onClick={onClick} />
    </nav>
  );
};
