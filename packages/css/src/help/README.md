# Struktur

For å bruke CSS-en for `Help` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

## HelpButton

```html
<button class="md-helpbutton [md-helpbutton--expanded, md-helpbutton--noarrow]">
  <svg-icon class="md-helpbutton__icon" />
  <!-- svg icon of some sort -->
</button>
```

## HelpText

```html
<div class="md-helptext">CONTENT</div>
```
