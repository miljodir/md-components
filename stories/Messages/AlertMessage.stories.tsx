import { Title, Subtitle, Description, Markdown, Primary, Controls } from '@storybook/addon-docs/blocks';
import React, { useState, useRef } from 'react';
import Readme from '../../packages/css/src/messages/AlertMessage.md';
import Editorial from './docs/AlertMessages.mdx';
import { MdAlertMessage } from '../../packages/react/src/messages/MdAlertMessage';
import type { Args, StoryFn } from '@storybook/react-webpack5';

export default {
  title: 'Meldinger/AlertMessage',
  component: MdAlertMessage,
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
          "`import { MdAlertMessage } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    label: {
      type: { name: 'string', required: false },
      description:
        'The content to display in the alert message. Can be either a plain string or a html-node containing subcontents.',
      table: {
        type: {
          summary: 'text | ReactNode',
        },
      },
      control: 'text',
    },
    description: {
      type: { name: 'string' },
      description:
        'Additional description content to display below the label in the alert message. Can be either a plain string or a html-node containing subcontents.',
      table: {
        type: {
          summary: 'text | ReactNode',
        },
      },
      control: 'text',
    },
    theme: {
      description: 'Theme of alert message',
      table: {
        type: {
          defaultValue: { summary: 'info' },
          summary: 'text',
        },
      },
      options: ['info', 'success', 'warning', 'error', 'info-box'],
      control: { type: 'inline-radio' },
    },
    fullWidth: {
      description: 'Make alert message full width. Non-full width has max-width = 634px',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    hideIcon: {
      description: 'Hide alert icon.',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    customIcon: {
      description: 'Custom icon. Overrides theme icon.',
      table: {
        type: {
          summary: 'DomElement | image | ReactNode',
        },
      },
      control: null,
    },
    closable: {
      description: 'Show close icon.',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
      control: { type: 'boolean' },
    },
    onClose: {
      description: 'Callback for reacting to closing message.',
      table: {
        defaultValue: { summary: 'function' },
        type: {
          summary: null,
        },
      },
      action: 'close',
    },
    className: {
      type: { name: 'string' },
      description: 'Class names to apply to the component.',
      table: {
        defaultValue: { summary: 'null' },
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
    },
    alignContent: {
      description: 'Decides vertical alignement of content i.e. icon and label.',
      table: {
        type: {
          defaultValue: { summary: 'center' },
          summary: 'text',
        },
      },
      options: ['start', 'center', 'end'],
      control: { type: 'inline-radio' },
    },
    expandable: {
      description: 'Make alert message expandable. Only applies if description is provided.',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    defaultExpanded: {
      description: 'Initial expanded state for uncontrolled expandable message.',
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

const Template: StoryFn<typeof MdAlertMessage> = (args: Args) => {
  const [show, setShow] = useState(true);
  const parent = useRef(null);

  const onClick = () => {
    setShow(false);
    setTimeout(() => {
      setShow(true);
    }, 700);
  };

  return <div ref={parent}>{show && <MdAlertMessage {...args} onClose={onClick} />}</div>;
};

export const InfoMessage = Template.bind({});
InfoMessage.args = {
  theme: 'info',
  label: 'Info',
  description: 'En informasjonsmelding. Nøytral i fargen.',
  hideIcon: false,
  closable: true,
  fullWidth: false,
  expandable: false,
};

export const SuccessMessage = Template.bind({});
SuccessMessage.args = {
  theme: 'success',
  label: 'Suksess',
  description: 'Bekreftelse! Dette gikk i orden. Meldingen din er nå sendt.',
  hideIcon: false,
  closable: true,
  fullWidth: false,
  expandable: false,
};

export const WarningMessage = Template.bind({});
WarningMessage.args = {
  theme: 'warning',
  label: 'Advarsel',
  description: 'Advarsel! Brukeren må være obs på noe viktig.',
  hideIcon: false,
  closable: true,
  fullWidth: false,
  expandable: false,
};

export const ErrorMessage = Template.bind({});
ErrorMessage.args = {
  theme: 'error',
  label: 'Error',
  description: 'Feil! Noe må rettes opp.',
  hideIcon: false,
  closable: true,
  fullWidth: false,
  expandable: false,
};

export const InfoBox = Template.bind({});
InfoBox.args = {
  theme: 'info-box',
  label: 'Info',
  description: 'En informasjonsmelding. Nøytral i fargen.',
  hideIcon: false,
  closable: true,
  fullWidth: false,
  expandable: false,
};