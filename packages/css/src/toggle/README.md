# Struktur

For å bruke CSS-en for `Toggle` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div>
  <div class="md-toggle__wrapper">
    <input class="md-toggle__checkbox" type="checkbox" checked="{true|false}" onChange="{}" />
    <label class="md-toggle__label-wrapper [md-toggle__label-wrapper--disabled]">
      <div class="md-toggle__label-text">{label}</div>
      <div class="md-toggle__label [md-toggle__label--checked, md-toggle__label--disabled]">
        <span class="md-toggle__button" />
      </div>
    </label>
  </div>
  <div class="md-toggle__error">{errorText}</div>
</div>
```
