import { Controls, Description, Markdown, Primary, Subtitle, Title } from '@storybook/addon-docs/blocks';
import React from 'react';
import { action } from 'storybook/actions';
import Readme from '../../packages/css/src/menu/README.md';
import { MdButton } from '../../packages/react/src/button/MdButton';
import { MdIconButton } from '../../packages/react/src/iconButton/MdIconButton';
import MdIconContentCopy from '../../packages/react/src/icons-material/MdIconContentCopy';
import MdIconDelete from '../../packages/react/src/icons-material/MdIconDelete';
import MdIconDownload from '../../packages/react/src/icons-material/MdIconDownload';
import MdIconEdit from '../../packages/react/src/icons-material/MdIconEdit';
import MdIconPerson from '../../packages/react/src/icons-material/MdIconPerson';
import MdIconUpload from '../../packages/react/src/icons-material/MdIconUpload';
import { MdMenu } from '../../packages/react/src/menu/MdMenu';
import type { MdMenuGroupOption, MdMenuProps } from '../../packages/react/src/menu/MdMenu';
import type { StoryFn } from '@storybook/react-webpack5';
import Editorial from './docs/Menu.mdx';

export default {
  title: 'Komponenter/Menu',
  component: MdMenu,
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
        // eslint-disable-next-line quotes
        component: "`import { MdMenu } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    trigger: {
      description: 'The trigger element that opens the menu (e.g. a button)',
      table: {
        type: { summary: 'ReactNode' },
      },
      control: false,
    },
    groups: {
      description: 'Groups of menu items',
      table: {
        type: { summary: 'MdMenuGroupOption[]' },
      },
      control: false,
    },
    size: {
      description: 'Size of the menu',
      options: ['small', 'default', 'large'],
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: 'string' },
      },
      control: { type: 'inline-radio' },
    },
    showDividers: {
      description: 'Show dividers between groups',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
      control: { type: 'boolean' },
    },
    placement: {
      description: 'Placement of the menu relative to the trigger',
      options: ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end'],
      table: {
        defaultValue: { summary: 'bottom-start' },
        type: { summary: 'string' },
      },
      control: { type: 'select' },
    },
  },
};

const defaultGroups: MdMenuGroupOption[] = [
  {
    id: 'g1',
    items: [
      { id: 'edit', label: 'Rediger', onClick: action('Edit') },
      { id: 'copy', label: 'Kopier', onClick: action('Copy') },
      { id: 'share', label: 'Del', onClick: action('Share') },
      { id: 'delete', label: 'Slett', disabled: true },
    ],
  },
];

const Template: StoryFn<MdMenuProps> = (args) => {
  return (
    <div style={{ minHeight: '300px' }}>
      <MdMenu {...args} />
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {
  trigger: <MdButton>{'Menyknapp'}</MdButton>,
  groups: defaultGroups,
  size: 'default',
  showDividers: false,
  placement: 'bottom-start',
};

export const WithIcons = Template.bind({});
WithIcons.args = {
  trigger: <MdButton>Menyknapp</MdButton>,
  groups: [
    {
      id: 'g1',
      items: [
        { id: 'edit', label: 'Rediger', icon: <MdIconEdit />, onClick: action('Edit') },
        { id: 'copy', label: 'Kopier', icon: <MdIconContentCopy />, onClick: action('Copy') },
        { id: 'download', label: 'Last ned', icon: <MdIconDownload />, onClick: action('Download') },
        { id: 'delete', label: 'Slett', icon: <MdIconDelete />, disabled: true },
      ],
    },
  ] as MdMenuGroupOption[],
};

export const WithGroupHeadingsAndDividers = Template.bind({});
WithGroupHeadingsAndDividers.args = {
  trigger: <MdButton>Alternativer</MdButton>,
  showDividers: true,
  groups: [
    {
      id: 'file',
      heading: 'Fil',
      items: [
        { id: 'download', label: 'Last ned', icon: <MdIconDownload />, onClick: action('Download') },
        { id: 'upload', label: 'Last opp', icon: <MdIconUpload />, onClick: action('Upload') },
      ],
    },
    {
      id: 'edit',
      heading: 'Rediger',
      items: [
        { id: 'edit-item', label: 'Rediger', icon: <MdIconEdit />, onClick: action('Edit') },
        { id: 'copy', label: 'Kopier', icon: <MdIconContentCopy />, onClick: action('Copy') },
      ],
    },
    {
      id: 'danger',
      heading: 'Risikosone',
      items: [{ id: 'delete', label: 'Slett', icon: <MdIconDelete />, onClick: action('Delete') }],
    },
  ] as MdMenuGroupOption[],
  size: 'default',
};

export const IconButtonTrigger = Template.bind({});
IconButtonTrigger.args = {
  trigger: (
    <MdIconButton label="Profile">
      <MdIconPerson />
    </MdIconButton>
  ),
  groups: [
    {
      id: 'g1',
      items: [
        { id: 'edit', label: 'Rediger', icon: <MdIconEdit />, onClick: action('Edit') },
        { id: 'copy', label: 'Kopier', icon: <MdIconContentCopy />, onClick: action('Copy') },
        { id: 'delete', label: 'Slett', icon: <MdIconDelete />, onClick: action('Delete') },
      ],
    },
  ] as MdMenuGroupOption[],
};
