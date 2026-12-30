# Struktur

For å bruke CSS-en for `RadioGroup` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-radiogroup [md-radiogroup--disabled]">
  <div class="md-radiogroup__label">
    <div>{label}</div>

    <div class="md-radiogroup_help-button"><MdHelpButton /> <- see MdHelpButton styles</div>
  </div>

  <div class="md-radiogroup_help-text [md-radiogroup_help-text--open]">
    <MdHelpText>{ helpText }</MdHelpText> <- see MdHelpText styles
  </div>

  <div class="md-radiogroup__options [md-radiogroup__options--vertical]">
    <MdRadioButton /> <- see MdRadioButton styles
  </div>

  <!-- if error -->
  <div class="md-radiogroup__error">{error}</div>
</div>
```
