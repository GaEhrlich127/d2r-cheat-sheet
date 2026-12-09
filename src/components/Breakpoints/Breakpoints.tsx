import { Card, Collapse, Divider, Table, Tabs, type TabsProps } from "antd";
import { classBreakpoints, type IBRDetails, type IClassDetails, type IFCRDetails, type IHRRDetails } from "./BreakpointInfo";
import type { ColumnsType } from "antd/es/table";
import { SECTION_IDS, type TClasses } from "global.types";
import styles from "./Breakpoints.module.scss";

interface IBreakpointsProps {
  activeClass: TClasses;
  onClassChange: (name: TClasses) => void;
};

export const Breakpoints = ({ activeClass, onClassChange }: IBreakpointsProps) => {
  const FCRColumns: ColumnsType<IFCRDetails> = [
    {
      title: "Faster Cast Rate (FCR)",
      dataIndex: "fasterCastRate",
      key: "FCR",
    },
    {
      title: "Cast Frames",
      dataIndex: "castFrames",
      key: "castFrames",
    },
    {
      title: "Action Flags",
      dataIndex: "actionFlags",
      key: "actionFlags",
    }
  ];

  const HRRColumns: ColumnsType<IHRRDetails> = [
    {
      title: "Faster Hit Recovery Rate (FHR)",
      dataIndex: "fasterHitRecovery",
      key: "fasterHitRecovery",
    },
    {
      title: "Recovery Frames",
      dataIndex: "hitRecoveryFrames",
      key: "hitRecoveryFrames",
    },
  ];
  
  const BRColumns: ColumnsType<IBRDetails> = [
    {
      title: "Faster Block Rate (BR)",
      dataIndex: "fasterBlockRate",
      key: "fasterBlockRate",
    },
    {
      title: "Block Frames",
      dataIndex: "blockFrames",
      key: "blockFrames",
    },
  ];

  const getCollapseItems = (classItem: IClassDetails) => {
    return [
      {
        key: "FCR",
        label: "Faster Cast Rate",
        children: (
          <div className={styles.tableContainer}>
            {classItem.FCRTables.map((table) => (
              <Card title={table.title} className={styles.tableCard} classNames={{ title: styles.tableCardTitle }}>
                <Table
                  key={`FCR${table.title ? `-${table.title}` : ""}`}
                  columns={FCRColumns}
                  dataSource={table.info}
                  pagination={false}
                  size="small"
                  tableLayout="auto"
                  scroll={{ x: "max-content" }}
                  style={{ width: "max-content" }}
                />
              </Card>
            ))}
          </div>
        ),
      },
      {
        key: "HRR",
        label: "Hit Recovery Rate",
        children: (
          <div className={styles.tableContainer}>
            {classItem.HRRTables.map((table) => (
              <Card title={table.title} className={styles.tableCard} classNames={{ title: styles.tableCardTitle }}>
                <Table
                  key={`HRR${table.title ? `-${table.title}` : ""}`}
                  columns={HRRColumns}
                  dataSource={table.info}
                  pagination={false}
                  size="small"
                  tableLayout="auto"
                  scroll={{ x: "max-content" }}
                  style={{ width: "max-content" }}
                />
              </Card>
            ))}
          </div>
        ),
      },
      {
        key: "BR",
        label: "Faster Block Rate",
        children: (
          <div className={styles.tableContainer}>
            {classItem.BRTables.map((table) => (
              <Card title={table.title} className={styles.tableCard} classNames={{ title: styles.tableCardTitle }}>
                <Table
                  key={`BR${table.title ? `-${table.title}` : ""}`}
                  columns={BRColumns}
                  dataSource={table.info}
                  pagination={false}
                  size="small"
                  tableLayout="auto"
                  scroll={{ x: "max-content" }}
                  style={{ width: "max-content" }}
                />
              </Card>
            ))}
          </div>
        ),
      }
    ];
  }

  const items: TabsProps["items"] = classBreakpoints.map((classItem) => ({
    key: classItem.name,
    label: classItem.name,
    children: <Collapse items={getCollapseItems(classItem)} />,
  }));

  return (
    <div id={SECTION_IDS.breakpoints} className={styles.container}>
      <Divider> <h2>Breakpoints - Select the class you want to view, then the breakpoints you want to see</h2> </Divider>
      <Tabs centered items={items} activeKey={activeClass} onChange={(key) => { onClassChange(key as TClasses); }} />
    </div>
  );
};
