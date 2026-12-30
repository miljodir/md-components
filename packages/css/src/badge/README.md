# Struktur

For å bruke CSS-en for `Badge` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn og elementer i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser. For å bruke dot-badge, fjern innholdet og legg til klassen `md-badge--dot`.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<span class="md-badge [md-badge--primary, md-badge--secondary, md-badge--error, md-badge--warning, md-badge--success, md-badge--info, md-badge--small, md-badge--large, md-badge--dot]">
    8
</span>
```
