import { Title, Subtitle, Description, Controls, Primary, Markdown } from '@storybook/addon-docs/blocks';

import React from 'react';
import { useArgs } from 'storybook/preview-api';
import Readme from '../../packages/css/src/stepper/README.md';
import { MdButton } from '../../packages/react/src/button/MdButton';
import { MdIconChevronForward } from '../../packages/react/src/icons-material/MdIconChevronForward';
import { MdStep } from '../../packages/react/src/stepper/MdStep';
import { MdStepper } from '../../packages/react/src/stepper/MdStepper';
import type { Args, StoryFn } from '@storybook/react-webpack5';
import Editorial from './docs/Stepper.mdx';

export default {
  title: 'Komponenter/Stepper',
  component: MdStepper,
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
        component: "`import { MdStepper, MdStep } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    activeStep: {
      type: { name: 'number' },
      description: 'The active step in the stepper. Starts at 0.',
      table: {
        defaultValue: { summary: 0 },
        type: {
          summary: 'number',
        },
      },
      control: { type: 'number' },
    },
    scrollToActiveStep: {
      type: { name: 'boolean' },
      description: 'Whether to scroll to the active step when it changes.',
      table: {
        defaultValue: { summary: false },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    className: {
      type: { name: 'string' },
      description: 'Additional CSS class names applied to the stepper container.',
      control: { type: 'text' },
    },
    children: {
      type: { name: 'ReactNode' },
      description: 'The steps in the stepper. Must be MdStep components.',
      table: {
        type: {
          summary: 'ReactNode',
        },
      },
      control: { type: 'ReactNode' },
    },
    MdStep_title: {
      type: { name: 'string' },
      description: 'Arg for MdStep. The title of the step.',
      table: {
        type: {
          summary: 'string',
        },
      },
      control: { type: 'string' },
    },
    MdStep_completedContent: {
      type: { name: 'ReactNode' },
      description: 'Arg for MdStep. The content to show when the step is completed. This is optional',
      table: {
        type: {
          summary: 'ReactNode',
        },
      },
      control: { type: 'ReactNode' },
    },
    MdStep_children: {
      type: { name: 'ReactNode' },
      description: 'Arg for MdStep. The content of the step.',
      table: {
        type: {
          summary: 'ReactNode',
        },
      },
      control: { type: 'ReactNode' },
    },
  },
};

export const Stepper: StoryFn<typeof MdStepper> = (args: Args) => {
  const [, updateArgs] = useArgs();

  const nextStep = () => {
    updateArgs({ activeStep: args.activeStep + 1 });
  };

  const prevStep = () => {
    updateArgs({ activeStep: args.activeStep - 1 });
  };

  const stepContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  };

  const buttonStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    gap: '1rem',
  };

  const fontStyle: React.CSSProperties = {
    fontFamily: 'Open sans',
  };

  return (
    <>
      <MdStepper
        activeStep={args.activeStep}
        scrollToActiveStep={args.scrollToActiveStep}
        className={args.className}
      >
        <MdStep
          style={fontStyle}
          title="Steg 1"
          completedContent={
            <div style={fontStyle}>
              Dette er et fullført steg, som kan vises annerledes dersom &quot;completedContent&quot;-egenskapen er
              angitt.
            </div>
          }
        >
          <div style={stepContentStyle}>
            <p>Dette er innholdet i steg 1, et MdStep. Det kan inneholde hva som helst &ndash; tekst eller HTML.</p>
            <MdButton rightIcon={<MdIconChevronForward />} onClick={nextStep}>
              Gå til steg 2
            </MdButton>
          </div>
        </MdStep>
        <MdStep
          title="Steg 2"
          style={fontStyle}
          completedContent={
            <div style={fontStyle}>Slik ser steg 2 ut når det er fullført. Det kan tilpasses helt etter behov.</div>
          }
        >
          <div style={stepContentStyle}>
            Dette er innholdet i et MdStep. Det kan inneholde hva som helst &ndash; tekst eller HTML.
            <p>Her er et tekstavsnitt!</p>
            <div style={buttonStyle}>
              <MdButton onClick={prevStep} theme="secondary">
                Tilbake
              </MdButton>
              <MdButton rightIcon={<MdIconChevronForward />} onClick={nextStep}>
                Gå til steg 3
              </MdButton>
            </div>
          </div>
        </MdStep>
        <MdStep style={fontStyle} title="Steg 3">
          <div style={stepContentStyle}>
            <p>Dette er det siste steget i dette eksempelet.</p>
            <MdButton onClick={prevStep} theme="secondary">
              Tilbake
            </MdButton>
          </div>
        </MdStep>
      </MdStepper>
    </>
  );
};
Stepper.args = {
  activeStep: 1,
  scrollToActiveStep: false,
  className: '',
};
