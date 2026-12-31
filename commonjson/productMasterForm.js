export const ProductMaster = [
  {
    fieldname: "product",
    label: "Product name",
    showLabel: true,
    type: "text",
    placeholder: "Enter product name",
    required: true
  },
  {
    fieldname: "quantity",
    label: "Quantity",
    showLabel: true,
    type: "number",
    placeholder: "0",
    required: true
  },
  {
    fieldname: "mrp",
    label: "mrp",
    showLabel: true,
    type: "select",
    placeholder: "Choose a mrp",
    required: true,
    options: [
      { label: "healthcare", value: "healthcare" },
      { label: "household", value: "household" },
      { label: "kitchenware", value: "kitchenware" }
    ]
  },
  {
    fieldname: "availability",
    label: "Availability",
    showLabel: false,
    type: "radio",
    required: true,
    defaultValue: "in-stock",
    options: [
      { label: "In stock", value: "in-stock" },
      { label: "Coming soon", value: "coming-soon" },
      { label: "Discontinued", value: "discontinued" }
    ]
  },
  {
    fieldname: "featured",
    label: "Featured product",
    showLabel: true,
    type: "checkbox",
    defaultValue: true
  },
  
  {
    fieldname: "productTabs",
    label: "Product Information",
    showLabel: true,
    type: "tabs",
    child: [
      {
        fieldname: "basicDetails",
        label: "Basic Details",
        type: "form",
        child: [
          {
            fieldname: "description",
            label: "Product Description",
            showLabel: true,
            type: "text",
            placeholder: "Enter product description",
            required: true
          },
          {
            fieldname: "brand",
            label: "Brand",
            showLabel: true,
            type: "text",
            placeholder: "Enter brand name",
            required: false
          }
        ]
      },
      {
        fieldname: "pricingDetails",
        label: "Pricing Details",
        type: "form",
        child: [
          {
            fieldname: "sellingPrice",
            label: "Selling Price",
            showLabel: true,
            type: "text",
            placeholder: "Enter selling price",
            required: true
          },
          {
            fieldname: "discount",
            label: "Discount (%)",
            showLabel: true,
            type: "text",
            placeholder: "Enter discount",
            required: false
          }
        ]
      },
      {
        fieldname: "stockDetails",
        label: "Stock Details",
        type: "form",
        child: [
          {
            fieldname: "minimumStock",
            label: "Minimum Stock",
            showLabel: true,
            type: "number",
            placeholder: "Enter minimum stock",
            required: true
          },
          {
            fieldname: "maximumStock",
            label: "Maximum Stock",
            showLabel: true,
            type: "number",
            placeholder: "Enter maximum stock",
            required: false
          }
        ]
      }
    ]
  },
  {
    fieldname: "addProductButton",
    label: "Add Product",
    showLabel: false,
    type: "button",
    label: "Add Product"
  },
];
