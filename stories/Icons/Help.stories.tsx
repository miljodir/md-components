import React from 'react';

import { MdIconHelp } from '../../packages/react/src/icons-material/MdIconHelp';
import { MdIconHelpFilled } from '../../packages/react/src/icons-material/MdIconHelpFilled';

import type { MdIconProps } from '../../packages/react/src/icons-material/icon.model';
import type { StoryFn } from '@storybook/react-webpack5';

export default {
  title: 'Ikoner/Help',
  component: MdIconHelp,
  parameters: {
    docs: {
      description: {
        component:
          // eslint-disable-next-line quotes
          "`import { MdIconHelp, MdIconHelpFilled } from '@miljodirektoratet/md-react'` <br/><br/> Help-ikon. Farge kan arves fra parent-komponent, eller settes direkte på komponenten selv. Den fylte varianten kan brukes for hover- eller active-states. I tillegg til egenskapene som listes her, godtar komponenten alle standardattributter for et HTML `SVG`-element.",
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

const Template: StoryFn<typeof MdIconHelp> = (args: MdIconProps) => {
  const style = { width: '32px', height: '32px', color: args.color };

  if (args.large) {
    style.height = '64px';
    style.width = '64px';
  }
  return (
    <div style={style}>
      <MdIconHelp {...args} />
    </div>
  );
};
const TemplateFilled = (args: Args) => {
  const style = { width: '32px', height: '32px', color: args.color };

  if (args.large) {
    style.height = '64px';
    style.width = '64px';
  }
  return (
    <div style={style}>
      <MdIconHelpFilled {...args} />
    </div>
  );
};

export const Help = Template.bind({});
Help.args = {
  large: false,
  className: '',
  color: '#005e5d',
};

export const HelpFilled = TemplateFilled.bind({});
HelpFilled.args = {
  large: false,
  className: '',
  color: '#005e5d',
};
