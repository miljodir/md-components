# Struktur

For å bruke CSS-en for `Tile` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<a
  class="md-tile [md-tile--secondary, md-tile--small, md-tile--medium, md-tile--fullWidth]"
  href="{href}"
  onClick="{handleClick}"
>
  <div class="md-tile__content">
    <div class="md-tile__content-icon">{icon}</div>
    <div class="md-tile__content-text">
      <div class="md-tile__content-heading">{heading}</div>
      <div class="md-tile__content-description">{description}</div>
    </div>
  </div>

  <div class="md-tile__arrow">
    <!-- Can be replaced with chevron down icon from Material Symbols -->
    <MdIconChevronForward height="{25}" />
  </div>
</a>