import React from 'react';

import { MdIconOpenInNew } from '../../packages/react/src/icons-material/MdIconOpenInNew';

import type { MdIconProps } from '../../packages/react/src/icons-material/icon.model';
import type { StoryFn } from '@storybook/react-webpack5';

export default {
  title: 'Ikoner/Open in new',
  component: MdIconOpenInNew,
  parameters: {
    docs: {
      description: {
        component:
          // eslint-disable-next-line quotes
          "`import { MdIconOpenInNew } from '@miljodirektoratet/md-react'` <br/><br/> Open in new window- / external link-ikon. Farge kan arves fra parent-komponent, eller settes direkte på komponenten selv. I tillegg til egenskapene som listes her, godtar komponenten alle standardattributter for et HTML `SVG`-element.",
      },
    },
  },
  argTypes: {
    large: {
      description: 'Use large version of icon. Best suited if displaying large icons.',
      table: {
        type: {
          summary: 'boolean',
        },
      },
      control: 'boolean',
    },
    className: {
      description: 'Classes for svg icon',
      table: {
        type: {
          summary: 'text',
        },
      },
      control: 'text',
    },
    color: {
      description: 'Set color of parent (for example purposes)',
      table: {
        type: {
          summary: 'text',
        },
      },
      control: 'color',
    },
  },
};

const Template: StoryFn<typeof MdIconOpenInNew> = (args: MdIconProps) => {
  const style = { width: '32px', height: '32px', color: args.color };

  if (args.large) {
    style.height = '64px';
    style.width = '64px';
  }
  return (
    <div style={style}>
      <MdIconOpenInNew {...args} />
    </div>
  );
};

export const OpenInNew = Template.bind({});
OpenInNew.args = {
  large: false,
  className: '',
  color: '#005e5d',
};
