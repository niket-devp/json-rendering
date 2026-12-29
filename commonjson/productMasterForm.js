export const ProductMaster =  [
    {
      "fieldname": "productName",
      "label": "Product name",
      "showLabel" : true,
      "type": "text",
      "placeholder": "Enter product name",
      "required": true
    },
    {
      "fieldname": "quantity",
      "label": "Quantity",
      "showLabel" : true,
      "type": "number",
      "placeholder": "0",
      "required": true
    },
    {
      "fieldname": "category",
      "label": "Category",
      "showLabel" : true,
      "type": "select",
      "placeholder": "Choose a category",
      "required": true,
      "options": [
        { "label": "healthcare", "value": "healthcare" },
        { "label": "household", "value": "household" },
        { "label": "kitchenware", "value": "kitchenware" }
      ]
    },
    {
      "fieldname": "availability",
      "label": "Availability",
      "showLabel" : false,
      "type": "radio",
      "required": true,
      "defaultValue": "in-stock",
      "options": [
        { "label": "In stock", "value": "in-stock" },
        { "label": "Coming soon", "value": "coming-soon" },
        { "label": "Discontinued", "value": "discontinued" }
      ]
    },
    {
      "fieldname": "featured",
      "label": "Featured product",
      "showLabel" : true,
      "type": "checkbox",
      "defaultValue": true
    },
    {
      "fieldname": "addProductButton",
      "label": "Add Product",
      "showLabel" : false,
      "type": "button",
      "label": "Add Product"
    }
  ]
