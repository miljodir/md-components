# Struktur

For å bruke CSS-en for `Tabs` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur. Stilsettingen for denne komponenten gjelder faneknappene – innhold og hva som skal vises er opp til deg.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-tabs-container [md-tabs__compact]">
  <div class="md-tabs-list" role="tablist" aria-label="Example tabs">
    <!-- Plain text tab -->
    <button class="md-tabs-button [md-tabs-button--disabled]" role="tab" aria-selected="true">
      <span class="md-tabs-button__label">Tab 1</span>
    </button>

    <!-- Icon and text tab. Use md-tabs-button__right-icon instead of the badge when needed. -->
    <button class="md-tabs-button" role="tab" aria-selected="false">
      <span class="md-tabs-button__left-icon" aria-hidden="true">{leftIcon}</span>
      <span class="md-tabs-button__label">Tab 2</span>
    </button>

    <!-- Badge tab. A badge requires a visible text label. -->
    <button class="md-tabs-button" role="tab" aria-selected="false">
      <span class="md-tabs-button__label">Tab 3</span>
      <span class="md-tabs-button__badge">
        <span class="md-badge md-badge--small md-badge--info">3</span>
      </span>
    </button>

    <!-- Icon-only tab. Keep aria-label for an accessible name. -->
    <button class="md-tabs-button" role="tab" aria-label="Notifications" aria-selected="false">
      <span class="md-tabs-button__left-icon" aria-hidden="true">{leftIcon}</span>
    </button>

    <!-- Chip tab. The prefix icon is shown before the optional tab icon when selected. -->
    <button class="md-chip [md-chip--disabled]" role="tab" aria-selected="true">
      <span class="md-chip__left-icon" aria-hidden="true">{chipsPrefixIcon}</span>
      <span class="md-tabs-button__left-icon" aria-hidden="true">{leftIcon}</span>
      <span class="md-tabs-button__label">Selected chip</span>
    </button>
  </div>

  <!-- This is the tab-content, and will need some logic to toggle what content to show. Handle as you see fit. -->
  <div class="md-tabs-panels">
    <div class="md-tab-panel" role="tabpanel" aria-label="Tab 1 content">
      <div>This is the first tab</div>
      <div>Content for the selected tab.</div>
    </div>

    <div class="md-tab-panel" role="tabpanel" aria-label="Tab 2 content" hidden>
      <div>This is the second tab</div>
      <div>Content for another tab.</div>
    </div>
  </div>
</div>
```

Bruk enten `md-tabs-button__badge` eller `md-tabs-button__right-icon` på en fane, ikke begge deler. Legg til `md-tabs-button--disabled` på en vanlig, deaktivert faneknapp, og `md-chip--disabled` på en deaktivert chip. Listen med faner strekker fanene slik at de får samme høyde som den høyeste fanen; dette sikrer at ikoner, etiketter og badges forblir på linje.
