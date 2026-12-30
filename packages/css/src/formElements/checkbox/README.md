# Struktur

For å bruke CSS-en for `Checkbox` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-checkbox [md-checkbox--disabled]">
  <input
    class="md-checkbox__input"
    checked="{true|false}"
    type="checkbox"
    value="{value}"
    disabled="{disabled}"
    {...otherProps}
  />
  <label class="md-checkbox__label">
    <span class="md-checkbox__labelText">{label}</span>
  </label>
</div>
```
