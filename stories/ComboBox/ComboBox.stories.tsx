import { Title, Subtitle, Description, Controls, Primary, Markdown } from '@storybook/addon-docs/blocks';

import React from 'react';
import { useArgs } from 'storybook/preview-api';
import Readme from '../../packages/css/src/formElements/combobox/README.md';
import Editorial from './docs/ComboBox.mdx';
import MdComboBox from '../../packages/react/src/formElements/MdComboBox';
import MdIconCalendarMonth from '../../packages/react/src/icons-material/MdIconCalendarMonth';
import type { Args } from '@storybook/react-webpack5';

export default {
  title: 'Skjema/Combobox',
  component: MdComboBox,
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
          "`import { MdComboBox } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    prefixIcon: {
      type: { name: 'ReactNode' },
      description:
        'Prefix icon to apply before the input field. If no icon is set, the default search icon will be used. If `hidePrefixIcon` is set to `true`, no icon will be rendered.',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'DomElement | image | ReactNode',
        },
      },
      control: { type: 'boolean' },
    },
    options: {
      type: { name: 'array', required: true },
      description: 'Array with data objects for select options',
      table: {
        type: {
          summary: '[{ value: string | number, text: string }, ...]',
        },
      },
    },
    defaultOptions: {
      type: { name: 'array' },
      description: 'Array with data objects for default autocomplete options',
      table: {
        type: {
          summary: '[{ value: string | number, text: string }, ...]',
        },
      },
    },
    value: {
      type: { name: 'string[] | string', required: true },
      description:
        'The currently selected values. Either an array of strings or a single string. For multiselect, value needs to be an array.',
      table: {
        type: {
          summary: '[string, string, ...] or string',
        },
      },
    },
    onSelectOption: {
      type: { name: 'function', required: true },
      description:
        'The handler for change events. Returns an array of strings for multiselect, or a single string value for single select.',
      table: {
        type: {
          summary: 'function',
        },
      },
    },
    label: {
      type: { name: 'string' },
      description: 'The label for the combobox.',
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
        'Object containing custom labels for button aria-labels. Properties: `helpTextFor`, `reset` and `openClose`. Falls back to Norwegian defaults if not provided.',
      table: {
        defaultValue: { summary: '{ helpTextFor: "Hjelpetekst for", reset: "Nullstill", openclose: "Åpne/Lukke" }' },
        type: {
          summary: '{ helpTextForm?: string; reset: string; openClose: string;}',
        },
      },
      control: { type: 'object' },
    },
    disabled: {
      type: { name: 'boolean' },
      description: 'Is the Combobox disabled?',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    mode: {
      description: 'Set size of combobox',
      options: ['small', 'medium', 'large'],
      table: {
        defaultValue: { summary: 'medium' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'inline-radio' },
    },
    helpText: {
      type: { name: 'string' },
      description: 'Help text for the combobox',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    supportText: {
      type: { name: 'string' },
      description: 'Support text for the combobox',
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
      description: 'Whether the combobox is in an error state',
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
      description: 'Display error text if `error` is set, and style the combobox as an error state',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    noResultsText: {
      type: { name: 'string' },
      description: 'The text to display when no results are found',
      table: {
        defaultValue: { summary: 'Ingen treff' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    dropdownHeight: {
      type: { name: 'number' },
      description: 'Set max height of dropdown in pixels. Deafults to `300px` if not set.',
      table: {
        defaultValue: { summary: 'variable' },
        type: {
          summary: 'number',
        },
      },
      control: { type: 'number' },
    },
    numberOfElementsShown: {
      type: { name: 'number' },
      description: 'Set max number of elements shown in dropdown. Note: ALL elements in list are still searchable.',
      table: {
        defaultValue: { summary: 'undefined' },
        type: {
          summary: 'number',
        },
      },
      control: { type: 'number' },
    },
    allowReset: {
      type: { name: 'boolean' },
      description: 'Show reset button in combobox when value is set',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    flip: {
      type: { name: 'boolean' },
      description: 'Allow popover to flip to the opposite side when it overflows',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
  },
};

const Template = (args: Args) => {
  const [, updateArgs] = useArgs();

  const handleSelect = (values: string[] | string) => {
    updateArgs({ ...args, value: values });
  };

  return (
    <div style={{ minHeight: '340px' }}>
      <MdComboBox
        {...args}
        value={args.value}
        options={args.options}
        prefixIcon={args.prefixIcon ? <MdIconCalendarMonth /> : null}
        onSelectOption={values => {
          handleSelect(values);
        }}
        aria-required="true"
      />
    </div>
  );
};

export const Multi = Template.bind({});
export const Single = Template.bind({});

Multi.args = {
  options: [
    { value: 'optionA', text: 'Valg A' },
    { value: 'optionB', text: 'Valg B' },
    { value: 'optionC', text: 'Valg C' },
    { value: 'optionD', text: 'Et annet valg som er litt langt' },
  ],
  value: ['optionA', 'optionD'],
  onSelectOption: () => {},
  defaultOptions: [],
  label: 'Label',
  labels: {
    helpTextFor: 'Hjelpetekst for',
    reset: 'Nullstill',
    openClose: 'Åpne/Lukke',
  },
  disabled: false,
  mode: 'medium',
  helpText:
    'Dette er en hjelpetekst som kommer frem når man trykker på hjelpeikonet (?), og som dytter tekstboksen ned.',
  supportText: 'Dette er en hjelpetekst',
  prefixIcon: true,
  errorText: '',
  error: false,
  hidePrefixIcon: false,
  allowReset: true,
  flip: false,
};

Single.args = {
  options: [
    { value: 'optionA', text: 'Valg A' },
    { value: 'optionB', text: 'Valg B' },
    { value: 'optionC', text: 'Valg C' },
    { value: 'optionD', text: 'Et annet valg som er litt langt' },
  ],
  value: 'optionA',
  onSelectOption: () => {},
  defaultOptions: [],
  label: 'Label',
  disabled: false,
  mode: 'medium',
  helpText:
    'Dette er en hjelpetekst som kommer frem når man trykker på hjelpeikonet (?), og som dytter tekstboksen ned.',
  supportText: 'Dette er en hjelpetekst.',
  prefixIcon: true,
  errorText: 'Feilmelding med forklaring og løsning.',
  error: true,
  hidePrefixIcon: false,
  allowReset: true,
  flip: false,
};
