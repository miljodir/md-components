# Struktur

For å bruke CSS-en for `DescriptionList` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<dl class="md-description-list [md-description-list--narrow]">
  <div class="md-description-list-item">
    <dt class="md-description-list-item-label">Label 1</dt>
    <dd class="md-description-list-item-description">Value 1</dd>
  </div>
  <div class="md-description-list-item">
    <dt class="md-description-list-item-label">Label 2</dt>
    <dd class="md-description-list-item-description">Value 2</dd>
  </div>
</dl>
```
