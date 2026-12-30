# Struktur

For å bruke CSS-en for `Textarea` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-textarea__outer-wrapper">
  <div class="md-textarea__label">
    <label htmlFor="id-for-text-area"> {label} </label>

    <div class="md-textarea__help-button">{button to trigger help text}</div>
  </div>

  <div class="md-textarea__help-text [md-textarea__help-text--open]">{helpText}</div>

  <div class="md-textarea__wrapper">
    <textarea id="id-for-text-area" class="md-textarea [md-textarea--disabled, md-textarea--readonly,
    md-textarea--error]" value={value} rows={number} placeholder="Placeholder text" disabled={true requires class
    'md-textarea--disabled'} readOnly={true requires class 'md-textarea--readonly'} ... />
  </div>

  <div class="md-textarea__error">{errorText}</div>
</div>
```
