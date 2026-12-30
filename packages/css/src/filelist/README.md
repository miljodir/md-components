# Struktur

For å bruke CSS-en for `FileList` fra `@miljodirektoratet/md-css` som en selvstendig variant – uten den tilhørende React-komponenten – bruk følgende HTML-struktur.

Klassenavn i hakeparenteser [] er valgfrie, togglable-/decorator- eller state-avhengige klasser.

Se [Storybook](https://miljodir.github.io/md-components) for eksempler og mer informasjon.

```html
<div class="md-filelist">
  <div class="md-filelist__file">
    <div class="md-filelist__file-label">
      <div class="md-filelist__file-icon">{fileIcon}</div>
      <div>
        <div>{file.name}</div>
        <div class="md-filelist__file-size">{file.size}</div>
      </div>
    </div>

    <div class="md-filelist__file-actions">
      <!-- Use html/css from MdIconButton for this button -->
      <MdIconButton class="md-icon-button md-icon-button--plain">{downloadIcon}</MdIconButton>
      <!-- Use html/css from MdIconButton for this button -->
      <MdIconButton class="md-icon-button md-icon-button--plain">{deleteIcon}</MdIconButton>
    </div>
  </div>

  <!-- Repeat for each file in list -->
  <div class="md-filelist__file">...</div>
</div>
```
