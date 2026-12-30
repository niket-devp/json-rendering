export const data = [
  {
    product: "Mop",
    quantity: 10,
    mrp: 500,
  },
  {
    product: "Wheat Flour",
    quantity: 30,
    mrp: 100,
  },
  {
    product: "Sunflower Oil",
    quantity: 20,
    mrp: 200,
  },
  {
    product: "Sugar",
    quantity: 0,
    mrp: 50,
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
      "key": "mrp",
      "label": "mrp"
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
  
