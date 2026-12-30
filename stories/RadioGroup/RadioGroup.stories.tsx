import { Title, Subtitle, Description, Markdown, Controls, Primary } from '@storybook/addon-docs/blocks';

import React from 'react';
import { useArgs } from 'storybook/preview-api';
import Readme from '../../packages/css/src/formElements/radiogroup/README.md';
import { MdRadioGroup } from '../../packages/react/src/formElements/MdRadioGroup';
import type { MdRadioGroupProps } from '../../packages/react/src/formElements/MdRadioGroup';
import Editorial from './docs/RadioGroup.mdx';

export default {
  title: 'Skjema/Radio/RadioGroup',
  component: MdRadioGroup,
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
          "`import { MdRadioGroup } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    label: {
      type: { name: 'string' },
      description: 'The label for the radio group.',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    labels: {
      type: { name: 'object' },
      description:
        'Object containing custom labels for button aria-labels. Properties: `helpTextFor`. Falls back to Norwegian defaults if not provided.',
      table: {
        defaultValue: { summary: '{ helpTextFor: "Hjelpetekst for" }' },
        type: {
          summary: '{ helpTextFor?: string; }',
        },
      },
      control: { type: 'object' },
    },
    options: {
      type: { name: 'array', required: true },
      description: 'Array with data for radio buttons',
      table: {
        type: {
          summary: '[{ value: string, text: string }, { value: string, text: string }, ...]',
        },
      },
    },
    value: {
      type: { name: 'string' },
      description: 'The selected option',
      table: {
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    disabled: {
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    id: {
      type: { name: 'number' },
      description: 'Id for the radio group. If not set, uses a random uuid',
      table: {
        defaultValue: { summary: 'useId()' },
        type: {
          summary: 'number',
        },
      },
      control: { type: 'text' },
    },
    direction: {
      options: ['horizontal', 'vertical'],
      table: {
        defaultValue: { summary: 'horizontal' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'inline-radio' },
    },
    helpText: {
      type: { name: 'string' },
      description: 'Help text for the radio group',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    error: {
      type: { name: 'boolean' },
      description: 'Whether the radio group is in an error state',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    errorText: {
      type: { name: 'string' },
      description: 'Display error text if `error` is set, and style the radio group as an error state',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    onChange: {
      type: { name: 'function' },
      description: 'The onChange handler for change events',
      table: {
        type: {
          summary: 'function',
        },
      },
    },
  },
};

const Template = (args: MdRadioGroupProps) => {
  const [, updateArgs] = useArgs();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateArgs({ ...args, value: e.target.value });
  };

  return <MdRadioGroup {...args} value={args.value} onChange={handleChange} />;
};

export const RadioGroup = Template.bind({});
RadioGroup.args = {
  options: [
    {
      value: '1',
      text: 'Alternativ 1',
    },
    {
      value: '2',
      text: 'Alternativ 2',
    },
    {
      value: '3',
      text: 'Alternativ 3',
    },
  ],
  label: 'Gruppe med radiobuttons',
  labels: {
    helpTextFor: 'Hjelpetekst for',
  },
  value: '2',
  disabled: false,
  direction: 'horizontal',
  helpText:
    'Dette er en hjelpetekst som kommer frem når man trykker på hjelpeikonet (?), og som dytter tekstboksen ned.',
  error: false,
  errorText: 'Feilmelding med forklaring og løsning.',
};
