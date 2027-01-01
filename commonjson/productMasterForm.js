export const ProductMaster = [
  {
    sectionType: "body",
    bodyClassname: "flex flex-wrap gap-4",
    child: [
      {
        label: "Product Name",
        isRequired: true,
        fieldType: "input",
        fieldName: "product_name",
        validation : function(data){
          return{
            isValid : data ? true : false ,
            message: "Product Name is required",
          }
        }
      },
      {
        label: "Quantity",
        isRequired: true,
        fieldType: "input",
        inputType: "number",
        fieldName: "quantity",
        validation: function (data) {
          const isValid = data !== undefined && data !== "" && Number(data) > 0;
          return {
            isValid,
            message: "Quantity must be greater than 0",
          };
        },
      },
      {
        label: "Category",
        isRequired: true,
        fieldType: "select",
        fieldName: "category",
        options: [
          { label: "Grocery", value: "grocery" },
          { label: "Dairy", value: "dairy" },
          { label: "Snacks", value: "snacks" },
        ],
        validation: function (data) {
          return {
            isValid: Boolean(data),
            message: "Category is required",
          };
        },
      },
      {
        label: "Price",
        isRequired: true,
        fieldType: "input",
        inputType: "number",
        fieldName: "price",
        validation: function (data) {
          const isValid = data !== undefined && data !== "" && Number(data) > 0;
          return {
            isValid,
            message: "Price must be greater than 0",
          };
        },
      },
    ],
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
    ],
    validation: function (data) {
      return {
        isValid: Boolean(data),
        message: "MRP is required",
      };
    },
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
    ],
    validation: function (data) {
      return {
        isValid: Boolean(data),
        message: "Availability is required",
      };
    },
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
            required: true,
            validation: function (data) {
              return {
                isValid: Boolean(data && String(data).trim()),
                message: "Product Description is required",
              };
            },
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
            required: true,
            validation: function (data) {
              const num = Number(data);
              const isValid =
                data !== undefined &&
                String(data).trim() !== "" &&
                !Number.isNaN(num) &&
                num > 0;
              return {
                isValid,
                message: "Selling Price must be a valid number greater than 0",
              };
            },
          },
          {
            fieldname: "discount",
            label: "Discount (%)",
            showLabel: true,
            type: "text",
            placeholder: "Enter discount",
            required: false,
            validation: function (data) {
              if (data === undefined || String(data).trim() === "") {
                return { isValid: true, message: "" };
              }
              const num = Number(data);
              const isValid = !Number.isNaN(num) && num >= 0 && num <= 100;
              return {
                isValid,
                message: "Discount must be between 0 and 100",
              };
            },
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
            required: true,
            validation: function (data) {
              const isValid =
                data !== undefined && data !== "" && Number(data) >= 0;
              return {
                isValid,
                message: "Minimum Stock must be 0 or greater",
              };
            },
          },
          {
            fieldname: "maximumStock",
            label: "Maximum Stock",
            showLabel: true,
            type: "number",
            placeholder: "Enter maximum stock",
            required: false,
            validation: function (data) {
              if (data === undefined || data === "") {
                return { isValid: true, message: "" };
              }
              const isValid = Number(data) >= 0;
              return {
                isValid, 
                message: "Maximum Stock must be 0 or greater",
              };
            },
          }
        ]
      }
    ]
  },
  {
    fieldname: "addProductButton",
    label: "Add Product",
    showLabel: false,
    type: "button"
  },
];