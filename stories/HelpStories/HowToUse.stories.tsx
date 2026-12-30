import { Title, Subtitle, Description, Markdown, Primary, Controls } from '@storybook/addon-docs/blocks';

import React from 'react';
import { useArgs } from 'storybook/preview-api';
import Readme from '../../packages/css/src/help/README.md';
import Editorial from './docs/HelpStories.mdx';
import { MdHelpButton } from '../../packages/react/src/help/MdHelpButton';
import { MdHelpText } from '../../packages/react/src/help/MdHelpText';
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
    children: {
      type: { name: 'string | html' },
      description: 'Text to display',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string | html',
        },
      },
      control: { type: 'text' },
    },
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

const Template = (args: Args) => {
  const [, updateArgs] = useArgs();

  const handleExpanded = (exp: boolean) => {
    updateArgs({ ...args, expanded: exp });
  };

  return (
    <div>
      <div style={{ display: 'flex', marginBottom: '.45em', fontFamily: 'Open sans' }}>
        <div style={{ marginRight: '0.5em' }}>Trykk på hjelpeikonet (?) for å vise/skjule hjelpeteksten.</div>
        <MdHelpButton
          expanded={args.expanded}
          hideArrow={args.hideArrow}
          onClick={() => {
            return handleExpanded(!args.expanded);
          }}
        />
      </div>
      <MdHelpText
        style={{
          display: args.expanded ? 'block' : 'none',
        }}
      >
        {args.children}
      </MdHelpText>
    </div>
  );
};

export const HelpButtonAndText = Template.bind({});
HelpButtonAndText.args = {
  children: 'Dette er en hjelpetekst som kommer frem når man trykker på hjelpeikonet.',
  expanded: false,
  hideArrow: false,
};
