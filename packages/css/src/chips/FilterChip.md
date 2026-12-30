# Struktur

For å bruke CSS-en for `FilterChip` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<button class="md-chip [md-chip--active, md-chip--disabled]">
  <div class="md-chip__left-icon">{leftIcon}</div>

  <div class="md-chip__label">{label}</div>
</button>
```
