# Struktur

For å bruke CSS-en for `Button` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<button class="md-icon-button [md-icon-button--border, md-icon-button--plain]">
  <div class="md-icon-button__icon">ICON</div>
</button>
```
