# Struktur

For å bruke CSS-en for `Button` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<button
  class="md-button [md-button--small, md-button--large, md-button--secondary, md-button--tertiary, md-button--danger, md-button--danger-secondary,  md-button--danger-tertiary, md-button--column]"
>
  <div class="md-button__topIcon">{topIcon}</div>
  <div class="md-button__content">
    <div class="md-button__leftIcon">{leftIcon}</div>
    BUTTON TEXT
    <div class="md-button__rightIcon">{rightIcon}</div>
  </div>
</button>
```
