// import { useState } from 'react';
import { Divider, Select, Table, Form, Input } from 'antd';
import styles from './Items.module.scss';
import { SECTION_IDS } from 'global.types';
import { itemBases, itemTypes, type IItemInfo } from './itemInfo';
import type { ColumnsType } from 'antd/es/table';

const itemImages = import.meta.glob<string>('assets/items/*.jpg', { eager: true, import: 'default' });

export const Items = () => {
  interface IItemForm {
    type?: string[];
    name?: string;
  }
  const [form] = Form.useForm<IItemForm>();
  const selectedTypes = Form.useWatch('type', form) ?? [];
  const search = (Form.useWatch('name', form) ?? '').toLowerCase();

  const filteredDataSource = itemBases.filter((item) => {
    if (selectedTypes.length > 0 && !selectedTypes.includes(item.type)) {
      return false;
    }

    const hasSearchTerm = (text: string) => text.toLowerCase().split('').filter(char => /[a-z0-9]/.test(char)).join('').includes(search);

    if (search) {
      const normalMatch = hasSearchTerm(item.normal);
      const exceptionalMatch = hasSearchTerm(item.exceptional);
      const eliteMatch = hasSearchTerm(item.elite);
      if (!normalMatch && !exceptionalMatch && !eliteMatch) {
        return false;
      }
    }

    return true;
  });

  const renderMatchedText = (text: string) => {
    if (!search) return text;

    const startIndex = text.toLowerCase().split('').filter(char => /[a-z0-9]/.test(char)).join('').indexOf(search);
    if (startIndex === -1) return text;

    return (
      <>
        {text.slice(0, startIndex)}
        <strong>{text.slice(startIndex, startIndex + search.length)}</strong>
        {text.slice(startIndex + search.length)}
      </>
    );
  };

  const columns: ColumnsType<IItemInfo> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      width: 150,
      render: (image: string, item) => (
        <img src={itemImages[`/src/assets/items/${image}`]} alt={item.normal} style={{ maxWidth: '75px' }} />
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 150,
    },
    {
      title: 'Normal',
      dataIndex: 'normal',
      key: 'normal',
      width: 150,
      render: (text: string) => renderMatchedText(text),
    },
    {
      title: 'Exceptional',
      dataIndex: 'exceptional',
      key: 'exceptional',
      width: 150,
      render: (text: string) => renderMatchedText(text),
    },
    {
      title: 'Elite',
      dataIndex: 'elite',
      key: 'elite',
      width: 150,
      render: (text: string) => renderMatchedText(text),
    },
    {
      title: 'Weight',
      dataIndex: 'shieldArmorWeight',
      key: 'shieldArmorWeight',
      width: 150,
    }
  ]; 

  return (
    <>
      <Divider>
        <h2 id={SECTION_IDS.items}>Items - view all item bases</h2>
      </Divider>
      <div className={styles.container}>
        <Form
          className={styles.searchFields}
          form={form}
          initialValues={{ type: [], name: '' }}
        >
          <Form.Item name="type" noStyle>
            <Select
              placeholder="Select item type"
              mode="multiple"
              allowClear
              options={itemTypes.map(type => ({ label: type, value: type }))}
              className={styles.searchElement}
            />
          </Form.Item>
          <Form.Item name="name" noStyle>
            <Input
              placeholder="Enter item name"
              className={styles.searchElement}
            />
          </Form.Item>
        </Form>
        <Table
          dataSource={filteredDataSource}
          columns={columns}
        />
      </div>
    </>
  );
};
