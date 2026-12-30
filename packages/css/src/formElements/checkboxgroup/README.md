# Struktur

For å bruke CSS-en for `CheckboxGroup` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-checkboxgroup [md-checkboxgroup--disabled]">
  <div class="md-checkboxgroup__label">
    <div>{label}</div>

    <!-- Optional button for handling help text -->
    <MdHelpButton />
  </div>

  <!-- Optional container for displaying helpt text -->
  <div class="md-checkboxgroup__help-text [md-checkboxgroup__help-text--open]">
    <MdHelpText>{helpText}</MdHelpText>
  </div>

  <div class="md-checkboxgroup__options [md-checkboxgroup__options--vertical] [md-checkboxgroup__options--grid]">
    <!-- Here we use the designsystem react components for checkbox, see structure for these separately -->
    <MdCheckbox />
    <MdCheckbox />
    <MdCheckbox />
    ... ))}
  </div>

  <div class="md-radiogroup__error">{error}</div>
</div>
```
