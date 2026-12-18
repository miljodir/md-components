import { Title, Subtitle, Description, Markdown, Primary, Controls } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
// @ts-expect-error: no type declarations for markdown file
import Readme from '../../packages/css/src/table/README.md';
import { MdTable } from '../../packages/react/src/table/MdTable';
import { MdTableBody } from '../../packages/react/src/table/MdTableBody';
import { MdTableCell } from '../../packages/react/src/table/MdTableCell';
import { MdTableContainer } from '../../packages/react/src/table/MdTableContainer';
import { MdTableHead } from '../../packages/react/src/table/MdTableHead';
import { MdTableHeaderCell } from '../../packages/react/src/table/MdTableHeaderCell';
import type { MdTableHeaderCellSorting } from '../../packages/react/src/table/MdTableHeaderCell';
import { MdTableRow } from '../../packages/react/src/table/MdTableRow';
import Editorial from './docs/Table.mdx';

export default {
  title: 'Components/Table',
  component: MdTable,
  parameters: {
    docs: {
      page: () => {
        return (
          <>
            <Title />
            <Subtitle />
            <Description />
            <Editorial />
            <Primary />
            <Controls />
            <Markdown>{Readme.toString()}</Markdown>
          </>
        );
      },
      description: {
        component:
          // eslint-disable-next-line quotes
          "`import { MdTableContainer, MdTable, MdTableHead, MdTableBody, MdTableRow, MdTableHeaderCell, MdTableCell } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    theme: {
      description: 'Color theme. `secondary` uses less vibrant colors',
      table: {
        type: {
          summary: 'primary | secondary',
        },
        defaultValue: { summary: 'primary' },
      },
      options: ['primary', 'secondary'],
      control: { type: 'inline-radio' },
    },
    striped: {
      description: 'Zebra stripes on body rows',
      table: {
        type: {
          summary: 'boolean',
        },
        defaultValue: { summary: 'false' },
      },
      control: { type: 'boolean' },
    },
    bordered: {
      description: 'Border around the table',
      table: {
        type: {
          summary: 'boolean',
        },
        defaultValue: { summary: 'true' },
      },
    },
    maxWidth: {
      description: 'Maximum width of the scroll container (`maxWidth` on `MdTableContainer`)',
      table: {
        type: { summary: 'string | number' },
        defaultValue: { summary: '100%' },
      },
      control: { type: 'text' },
    },
    maxHeight: {
      description: 'Maximum height of the scroll container (`maxHeight` on `MdTableContainer`)',
      table: { type: { summary: 'string | number' } },
      control: { type: 'text' },
    },
    stickyHeader: {
      description: 'Keep the header visible while scrolling (`sticky` on `MdTableHead`)',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
      control: { type: 'boolean' },
    },
    thAlign: {
      description: 'Text alignment of header cells (`alignment` on `MdTableHeaderCell`)',
      table: {
        type: {
          summary: 'left | center | right',
        },
        defaultValue: { summary: 'left' },
      },
      options: ['left', 'center', 'right'],
      control: { type: 'inline-radio' },
    },
    tdAlign: {
      description: 'Text alignment of data cells (`alignment` on `MdTableCell`)',
      table: {
        type: {
          summary: 'left | center | right',
        },
        defaultValue: { summary: 'left' },
      },
      options: ['left', 'center', 'right'],
      control: { type: 'inline-radio' },
    },
    sortable: {
      description: 'Sortable column headers (`sorting` on `MdTableHeaderCell`)',
      table: {
        type: {
          summary: 'boolean',
        },
        defaultValue: { summary: 'false' },
      },
      control: { type: 'boolean' },
    },
  },
};

interface TableArgs {
  theme?: 'primary' | 'secondary';
  sortable?: boolean;
  striped?: boolean;
  bordered?: boolean;
  maxWidth?: React.CSSProperties['maxWidth'];
  maxHeight?: React.CSSProperties['maxHeight'];
  stickyHeader?: boolean;
  thAlign?: 'left' | 'center' | 'right';
  tdAlign?: 'left' | 'center' | 'right';
}

const rows = [
  {
    county: 'Agder',
    number: 42,
    region: 'Sørlandet',
    adminCentre: 'Kristiansand',
    largestMunicipality: 'Kristiansand',
    coastal: 'Ja',
    municipalities: 25,
  },
  {
    county: 'Innlandet',
    number: 34,
    region: 'Østlandet',
    adminCentre: 'Hamar',
    largestMunicipality: 'Ringsaker',
    coastal: 'Nei',
    municipalities: 46,
  },
  {
    county: 'Nordland',
    number: 18,
    region: 'Nord-Norge',
    adminCentre: 'Bodø',
    largestMunicipality: 'Bodø',
    coastal: 'Ja',
    municipalities: 41,
  },
  {
    county: 'Trøndelag',
    number: 50,
    region: 'Trøndelag',
    adminCentre: 'Steinkjer',
    largestMunicipality: 'Trondheim',
    coastal: 'Ja',
    municipalities: 38,
  },
  {
    county: 'Vestland',
    number: 46,
    region: 'Vestlandet',
    adminCentre: 'Bergen',
    largestMunicipality: 'Bergen',
    coastal: 'Ja',
    municipalities: 43,
  },
];

type Row = (typeof rows)[number];

const columns: { key: keyof Row; label: string }[] = [
  { key: 'county', label: 'Fylke' },
  { key: 'number', label: 'Fylkesnummer' },
  { key: 'region', label: 'Landsdel' },
  { key: 'adminCentre', label: 'Administrasjonssenter' },
  { key: 'largestMunicipality', label: 'Største kommune' },
  { key: 'coastal', label: 'Kystfylke' },
  { key: 'municipalities', label: 'Antall kommuner' },
];

const formatValue = (value: string | number) => {
  return typeof value === 'number' ? value.toLocaleString('nb-NO', { maximumFractionDigits: 1 }) : value;
};

export const Table = (args: TableArgs) => {
  const [sort, setSort] = useState<{ key: keyof Row; direction: 'ascending' | 'descending' }>();

  const sortingFor = (key: keyof Row): MdTableHeaderCellSorting | undefined => {
    if (!args.sortable) {
      return undefined;
    }
    return {
      direction: sort?.key === key ? sort.direction : 'none',
      onSort: () => {
        return setSort({
          key,
          direction: sort?.key === key && sort.direction === 'ascending' ? 'descending' : 'ascending',
        });
      },
    };
  };

  const sortedRows =
    args.sortable && sort
      ? [...rows].sort((a, b) => {
          const result = a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0;
          return sort.direction === 'ascending' ? result : -result;
        })
      : rows;

  const table = (
    <MdTable theme={args.theme} striped={args.striped} bordered={args.bordered} aria-labelledby="table-title">
      <MdTableHead sticky={args.stickyHeader}>
        <MdTableRow>
          {columns.map(column => {
            return (
              <MdTableHeaderCell key={column.key} scope="col" alignment={args.thAlign} sorting={sortingFor(column.key)}>
                {column.label}
              </MdTableHeaderCell>
            );
          })}
        </MdTableRow>
      </MdTableHead>
      <MdTableBody>
        {sortedRows.map(row => {
          return (
            <MdTableRow key={row.county}>
              {columns.map((column, index) => {
                return index === 0 ? (
                  <MdTableHeaderCell key={column.key} scope="row" alignment={args.thAlign}>
                    {formatValue(row[column.key])}
                  </MdTableHeaderCell>
                ) : (
                  <MdTableCell key={column.key} alignment={args.tdAlign}>
                    {formatValue(row[column.key])}
                  </MdTableCell>
                );
              })}
            </MdTableRow>
          );
        })}
      </MdTableBody>
    </MdTable>
  );

  return (
    <>
      <div id="table-title" className="md-table__caption">
        Fylker
      </div>
      <MdTableContainer maxWidth={args.maxWidth} maxHeight={args.maxHeight} aria-labelledby="table-title">
        {table}
      </MdTableContainer>
    </>
  );
};
Table.args = {
  theme: 'primary',
  sortable: false,
  striped: false,
  bordered: true,
  stickyHeader: false,
  thAlign: 'left',
  tdAlign: 'left',
};
