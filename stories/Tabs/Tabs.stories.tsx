import { Title, Subtitle, Description, Markdown, Controls, Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import Readme from '../../packages/css/src/tabs/README.md';
import { MdIconCheck } from '../../packages/react/src/icons-material/MdIconCheck';
import { MdIconHome } from '../../packages/react/src/icons-material/MdIconHome';
import { MdIconInfo } from '../../packages/react/src/icons-material/MdIconInfo';
import { MdBadge } from '../../packages/react/src/badge/MdBadge';
import { MdTab } from '../../packages/react/src/tabs/MdTab';
import { MdTabs } from '../../packages/react/src/tabs/MdTabs';
import type { Args, StoryFn } from '@storybook/react-webpack5';
import MdIconWarning from '../../packages/react/src/icons-material/MdIconWarning';
import Editorial from './docs/Tabs.mdx';

export default {
  title: 'Komponenter/Tabs',
  component: MdTabs,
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
        component: "`import { MdTabs, MdTab } from '@miljodirektoratet/md-react'`",
      },
    },
  },
  argTypes: {
    children: {
      description: 'Tabs content',
      table: {
        type: {
          summary: 'MdTab-components',
        },
      },
    },
    disabledTabs: {
      type: { name: 'string[]' },
      description: 'Disable one or more child tabs.',
      table: {
        defaultValue: { summary: '[]' },
        type: {
          summary: 'string[]',
        },
      },
      options: ['Tab 1', 'Tab 2', 'Tab 3'],
      control: { type: 'check' },
    },
    initialTab: {
      type: { name: 'number' },
      description:
        'Sets the index of the tab to be shown initially. Defaults to the first tab. This example sets Tab 1 as initial.',
      table: {
        defaultValue: { summary: '0' },
        type: {
          summary: 'number',
        },
      },
      control: { type: 'number' },
    },
    chips: {
      type: { name: 'boolean' },
      description: 'Use chips instead of buttons for the tab titles.',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
    },
    chipsPrefixIcon: {
      type: { name: 'ReactNode' },
      description:
        'Prefix icon to apply before chip label if active. Will render a 16px x 16px container with icon passed.',
      table: {
        defaultValue: { summary: 'false' },
        type: {
          summary: 'DomElement | image | ReactNode',
        },
      },
      control: { type: 'boolean' },
    },
    compact: {
      type: { name: 'boolean' },
      description: 'Use compact mode for the tabs.',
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

const panelContent = (heading: string, description: string) => {
  return (
    <>
      <div style={{ fontSize: '20px', marginBottom: '.5em' }}>{heading}</div>
      <div>{description}</div>
    </>
  );
};

const defaultArgs = {
  disabledTabs: [],
  initialTab: 0,
  chips: false,
  chipsPrefixIcon: false,
  compact: false,
};

export const MixedVariants: StoryFn<Args> = (args: Args) => {
  return (
    <MdTabs
      initialTab={args.initialTab}
      chips={args.chips}
      chipsPrefixIcon={args.chipsPrefixIcon ? <MdIconCheck /> : null}
      compact={args.compact}
    >
      <MdTab title="Kun tekst" disabled={args.disabledTabs?.includes('Tab 1')}>
        {panelContent('Kun tekst', 'Denne fanen bruker en ren tekstetikett, uten ikon eller badge.')}
      </MdTab>
      <MdTab
        title="Med ikon"
        disabled={args.disabledTabs?.includes('Tab 2')}
        leftIcon={<MdIconHome aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Ikon og tekst', 'Denne fanen kombinerer et venstrestilt ikon med en tekstetikett.')}
      </MdTab>
      <MdTab
        title="Med badge"
        disabled={args.disabledTabs?.includes('Tab 3')}
        badge={<MdBadge count={3} size="small" theme="info" />}
      >
        {panelContent('Tekst og badge', 'Denne fanen kombinerer en tekstetikett med en badge på høyre side.')}
      </MdTab>
      <MdTab
        title="Kun ikon"
        iconOnly
        disabled={args.disabledTabs?.includes('Tab 4')}
        leftIcon={<MdIconInfo aria-hidden="true" width="20" height="20" />}
      >
        {panelContent(
          'Kun ikon',
          'Denne fanen bruker kun et ikon. Bruk en beskrivende tittel for skjermlesere når kun ikoner vises.',
        )}
      </MdTab>
    </MdTabs>
  );
};
MixedVariants.args = defaultArgs;

export const PlainText: StoryFn<Args> = (args: Args) => {
  return (
    <MdTabs
      initialTab={args.initialTab}
      chips={args.chips}
      chipsPrefixIcon={args.chipsPrefixIcon ? <MdIconCheck /> : null}
      compact={args.compact}
    >
      <MdTab title="Fane 1" disabled={args.disabledTabs?.includes('Tab 1')}>
        {panelContent('Ren tekst', 'Denne fanen inneholder kun en tekstetikett.')}
      </MdTab>
      <MdTab title="Fane 2" disabled={args.disabledTabs?.includes('Tab 2')}>
        {panelContent('Ren tekst', 'Denne fanen inneholder også kun en tekstetikett.')}
      </MdTab>
      <MdTab title="Fane 3" disabled={args.disabledTabs?.includes('Tab 3')}>
        {panelContent('Ren tekst', 'Bruk denne varianten for enkel, tekstbasert navigasjon.')}
      </MdTab>
    </MdTabs>
  );
};
PlainText.args = defaultArgs;

export const IconsAndText: StoryFn<Args> = (args: Args) => {
  return (
    <MdTabs
      initialTab={args.initialTab}
      chips={args.chips}
      chipsPrefixIcon={args.chipsPrefixIcon ? <MdIconCheck /> : null}
      compact={args.compact}
    >
      <MdTab
        title="Fane 1"
        disabled={args.disabledTabs?.includes('Tab 1')}
        leftIcon={<MdIconHome aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Ikon og tekst', 'Denne fanen kombinerer et venstrestilt ikon med en tekstetikett.')}
      </MdTab>
      <MdTab
        title="Fane 2"
        disabled={args.disabledTabs?.includes('Tab 2')}
        leftIcon={<MdIconInfo aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Ikon og tekst', 'Ikoner hjelper brukere med å identifisere fanen raskere.')}
      </MdTab>
      <MdTab
        title="Fane 3"
        disabled={args.disabledTabs?.includes('Tab 3')}
        leftIcon={<MdIconWarning aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Ikon og tekst', 'Teksten forblir tilgjengelig ved siden av ikonet.')}
      </MdTab>
    </MdTabs>
  );
};
IconsAndText.args = defaultArgs;

export const IconsOnly: StoryFn<Args> = (args: Args) => {
  return (
    <MdTabs
      initialTab={args.initialTab}
      chips={args.chips}
      chipsPrefixIcon={args.chipsPrefixIcon ? <MdIconCheck /> : null}
      compact={args.compact}
    >
      <MdTab
        title="Fane 1"
        iconOnly
        disabled={args.disabledTabs?.includes('Tab 1')}
        leftIcon={<MdIconHome aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Kun ikon', 'Tekstetiketten er skjult, men fanen har fortsatt et tilgjengelig navn.')}
      </MdTab>
      <MdTab
        title="Fane 2"
        iconOnly
        disabled={args.disabledTabs?.includes('Tab 2')}
        leftIcon={<MdIconInfo aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Kun ikon', 'Bruk en beskrivende tittel for skjermlesere når kun ikoner vises.')}
      </MdTab>
      <MdTab
        title="Fane 3"
        iconOnly
        disabled={args.disabledTabs?.includes('Tab 3')}
        leftIcon={<MdIconWarning aria-hidden="true" width="20" height="20" />}
      >
        {panelContent('Kun ikon', 'Faner med kun ikoner fungerer best med velkjente, tydelige ikoner.')}
      </MdTab>
    </MdTabs>
  );
};
IconsOnly.args = defaultArgs;

export const Badges: StoryFn<Args> = (args: Args) => {
  return (
    <MdTabs
      initialTab={args.initialTab}
      chips={args.chips}
      chipsPrefixIcon={args.chipsPrefixIcon ? <MdIconCheck /> : null}
      compact={args.compact}
    >
      <MdTab
        title="Fane 1"
        disabled={args.disabledTabs?.includes('Tab 1')}
        badge={<MdBadge count={3} size="small" theme="info" />}
      >
        {panelContent('Badge', 'En badge kan vise et antall eller en status til høyre for tekstetiketten.')}
      </MdTab>
      <MdTab
        title="Fane 2"
        disabled={args.disabledTabs?.includes('Tab 2')}
        badge={<MdBadge count={12} size="small" theme="success" />}
      >
        {panelContent('Badge', 'Badges brukes sammen med en tekstetikett.')}
      </MdTab>
      <MdTab
        title="Fane 3"
        disabled={args.disabledTabs?.includes('Tab 3')}
        badge={<MdBadge count={0} size="small" theme="warning" />}
      >
        {panelContent('Badge', 'En badge plasseres til høyre for tekstetiketten.')}
      </MdTab>
    </MdTabs>
  );
};
Badges.args = defaultArgs;
