export const data = [
  {
    product: "Mop",
    quantity: 10,
    category: "Household",
  },
  {
    product: "Wheat Flour",
    quantity: 30,
    category: "Flour",
  },
  {
    product: "Sunflower Oil",
    quantity: 20,
    category: "Oil",
  },
  {
    product: "Sugar",
    quantity: 0,
    category: "Grocery",
  },
];

export const columns = [
    {
      "key": "product",
      "label": "Product Name"
    },
    {
      "key": "quantity",
      "label": "Quantity"
    },
    {
      "key": "category",
      "label": "Category"
    }
  ];

  export const filter = 
  {
      "fieldname": "Quantity Filter",
      "label": "Quantity Filter",
      "showLabel" : false,
      "type": "radio",
      "required": true,
      "defaultValue": "in-stock",
      "options": [
        { "label": "In stock", "value": "in-stock" },
        { "label": "Out of stock", "value": "out-of-stock" },
        { "label": "below threshold", "value": "below threshold" }
      ]
}
