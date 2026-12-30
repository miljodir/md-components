# Struktur

For å bruke CSS-en for `Tag` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-tag [md-tag-theme--primary, md-tag-theme--secondary, md-tag-theme--success, md-tag-theme--warning, md-tag-theme--info, md-tag-theme--error,  md-tag-type--base, md-tag-type--light, md-tag-type--outline]">
  <div className='md-tag-icon'>
      {icon}
  </div>
  <div>
    {label}
  </div>
</div>
```
