# Struktur

For å bruke CSS-en for `TileVertical` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<a
  class="md-tile-vertical [md-tile-vertical--secondary, md-tile-vertical--small, md-tile-vertical--large]"
  href="{href}"
  onClick="{handleClick}"
>
  <div class="md-tile-vertical__content">
    <div class="md-tile-vertical__content-icon">{icon}</div>
    <div class="md-tile-vertical__content-text">
      <div class="md-tile-vertical__content-heading">{heading}</div>
      <div class="md-tile-vertical__content-description">{description}</div>
    </div>
  </div>
</a>
```
