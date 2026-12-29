# JSON-powered common form

`components/shared/CommonForm/CommonForm.jsx` renders a form from a JSON
configuration. Add or remove field objects in
`commonjson/productMasterForm.json`; the page and renderer do not need to be
rewritten for each form.

Supported field types:

- `text`, `email`, `number`, and other native input types
- `select` or `dropdown` with an `options` array
- `checkbox` for a boolean value
- `radio` with an `options` array

Each field needs a unique `name`, a `label`, and a `type`. Fields can also
include `required`, `placeholder`, `description`, and `defaultValue`.

For example:

```json
{
  "title": "Contact details",
  "submitLabel": "Save",
  "fields": [
    {
      "name": "email",
      "label": "Email address",
      "type": "email",
      "required": true
    },
    {
      "name": "contactMethod",
      "label": "Preferred contact method",
      "type": "select",
      "options": [
        { "label": "Email", "value": "email" },
        { "label": "Phone", "value": "phone" }
      ]
    },
    {
      "name": "updates",
      "label": "Send me product updates",
      "type": "checkbox",
      "defaultValue": false
    }
  ]
}
```

`CommonForm` takes the config and an `onClick(values)` callback. The example
page displays the submitted values as JSON; connect the callback to an API or
server action when saving real data.
