import { Title, Subtitle, Description, Markdown, Primary, Controls } from '@storybook/addon-docs/blocks';

import React from 'react';
import { useArgs } from 'storybook/preview-api';
import Readme from '../../packages/css/src/help/README.md';
import Editorial from './docs/HelpButton.mdx';
import { MdHelpButton } from '../../packages/react/src/help/MdHelpButton';
import type { Args } from '@storybook/react-webpack5';

export default {
  title: 'Komponenter/Help',
  component: MdHelpButton,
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
          "`import { MdHelpButton } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    expanded: {
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    hideArrow: {
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    'aria-label': {
      description: 'Aria label',
      table: {
        type: {
          summary: 'text',
        },
      },
      control: { type: 'text' },
    },
    labels: {
      type: { name: 'object' },
      description:
        'Object containing custom labels for button aria-labels. Properties: `helpText`. Falls back to Norwegian defaults if not provided.',
      table: {
        defaultValue: { summary: '{ helpText: "Hjelpetekst"}' },
        type: {
          summary: '{ helpText?: string;}',
        },
      },
      control: { type: 'object' },
    },     
    onClick: {
      type: { name: 'function' },
      description: 'The onClick handler for change events',
      table: {
        type: {
          summary: 'function',
        },
      },
    },
  },
};

const HelpButtonTemplate = (args: Args) => {
  const [, updateArgs] = useArgs();

  const handleExpanded = (exp: boolean) => {
    updateArgs({ ...args, expanded: exp });
  };

  return (
    <MdHelpButton
      expanded={args.expanded}
      hideArrow={args.hideArrow}
      labels={args.labels}
      onClick={() => {
        return handleExpanded(!args.expanded);
      }}
    />
  );
};

export const HelpButton = HelpButtonTemplate.bind({});
HelpButton.args = {
  expanded: false,
  hideArrow: false,
  labels: {
    helpText: 'Hjelpetekst'
  }
};
