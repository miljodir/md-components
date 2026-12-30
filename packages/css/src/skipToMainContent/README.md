# Struktur

For å bruke CSS-en for `SkipToMainContent` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<a className="md-skip-to-main-content[:focus-visible]" href="#main-content-anchor">Skip to main content</a>
```
