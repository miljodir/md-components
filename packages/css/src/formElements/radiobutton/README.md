# Struktur

For å bruke CSS-en for `RadioButton` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-radiobutton [md-checkbox--disabled]">
  <span class="md-radiobutton__check-area">
    <span class="md-radiobutton__selected-dot" />
  </span>
  <input
    id="{radioGroupId}"
    type="radio"
    value="{value}"
    checked="{true|false}"
    disabled="{disabled}"
    {...otherProps}
  />
  <label>{label}</label>
</div>
```
