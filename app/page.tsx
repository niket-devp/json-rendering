"use client";

import { useState } from "react";
import CommonForm from "../components/shared/CommonForm/CommonForm";
import CommonTable from "../components/shared/CommonTable/CommonTable";
import { ProductMaster } from "../commonjson/productMasterForm";
import { data, columns, filter } from "../commonjson/productTable";

type ValidationResult = { isValid: boolean; message: string };
type FormField = {
  fieldname?: string;
  fieldName?: string;
  type?: string;
  sectionType?: string;
  child?: FormField[];
  validation?: (data: unknown) => ValidationResult;
};
type FormDataMap = Record<string, string | number | boolean | Record<string, string | number | boolean>>;
type ErrorMap = Record<string, string | Record<string, string>>;

export default function Home() {

  const tabsField = ProductMaster.find((item) => "type" in item && item.type === "tabs");
  const defaultTab = tabsField && "child" in tabsField && Array.isArray(tabsField.child) && tabsField.child[0] && "fieldname" in tabsField.child[0] &&
    typeof tabsField.child[0].fieldname === "string"
      ? tabsField.child[0].fieldname
      : "";

  const [submittedValues, setSubmittedValues] = useState<FormDataMap | null>(null);
  const [productData, setProductData] = useState<FormDataMap>( defaultTab ? { tab: defaultTab } : {} );
  const [errors, setErrors] = useState<ErrorMap>({});
  const [quantityFilter, setQuantityFilter] = useState<Record<string, string | number | boolean>>({});
  const [table, setTable] = useState<Record<string, string | number | boolean>[]>([
    { key: 1, product: "", quantity: "", mrp: 0 },
    { key: 2, product: "", quantity: "", mrp: 0 },
    { key: 3, product: "", quantity: "", mrp: 0 }
  ]);
  const dropDownData = data.map((row) => row.product);

  function handleTableChange(action: "addLine" | "remove" | "addData", rowIndex?: number, key?: string, value?: string | number) {
    setTable((prev): Record<string, string | number | boolean>[] => {
      if (action === "addLine") {
        return [...prev, { key: Date.now(), product: "", quantity: "", mrp: 0 }];
      }

      if (action === "remove") {
        if (prev.length === 1) {
          return [{ key: Date.now(), product: "", quantity: "", mrp: 0 }];
        }
        return prev.filter((row) => row.key !== rowIndex);
      }

      if (action === "addData") {
        if (!key || value === undefined || rowIndex === undefined) {
          return prev;
        }

        return prev.map((row) => {
          if (row.key !== rowIndex) {
            return row;
          }
          if (key === "product") {
            return { ...row, product: value };
          }
          if (key === "quantity") {
            return { ...row, quantity: value };
          }
          if (key === "mrp") {
            return { ...row, mrp: value };
          }
          return row;
        });
      }

      return prev;
    });
  }

  function validateAll(fieldsList: FormField[], data: FormDataMap) {
    const newErrors: ErrorMap = {};
    let hasError = false;

    for (const field of fieldsList) {
      const name = field.fieldname || field.fieldName;

      if (field.sectionType === "body") {
        const bodyResult = validateAll(field.child || [], data);
        Object.assign(newErrors, bodyResult.newErrors);
        if (bodyResult.hasError) hasError = true;
      } else if (field.type === "tabs") {
        for (const tab of field.child || []) {
          const tabKey = tab.fieldname || "";
          const tabData = typeof data?.[tabKey] === "object" && data?.[tabKey] !== null ? (data[tabKey] as FormDataMap) : {};
          const tabResult = validateAll(tab.child || [], tabData);
          newErrors[tabKey] = tabResult.newErrors as Record<string, string>;
          if (tabResult.hasError) hasError = true;
        }
      } else if (field.validation && name) {
        const res = field.validation(data?.[name]);
        if (!res.isValid) {
          newErrors[name] = res.message;
          hasError = true;
        }
      }
    }

    return { newErrors, hasError };
  }

  function handleClick(_field: unknown, values: FormDataMap) {
    const { newErrors, hasError } = validateAll(ProductMaster as FormField[], values);
    setErrors(newErrors);
    if (hasError) {
      setSubmittedValues(null);
      return;
    }
    setSubmittedValues(values);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: FormField, fieldName: string, tabName?: string) {
    const value = e.target instanceof HTMLInputElement && e.target.type === "checkbox"
                  ? e.target.checked
                  : e.target.value;

    if (tabName) {
      setProductData((prevData) => ({
        ...prevData,
        [tabName]: {
          ...(typeof prevData[tabName] === "object" && prevData[tabName] !== null ? prevData[tabName] : {}),
          [fieldName]: value,
        },
      }));
    } else {
      setProductData((prevData) => ({
        ...prevData,
        [fieldName]: value,
      }));
    }

    if (field?.validation) {
      const result = field.validation(value);
      const errorMsg = result.isValid ? "" : result.message;
      if (tabName) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [tabName]: {
            ...(typeof prevErrors[tabName] === "object" && prevErrors[tabName] !== null ? prevErrors[tabName] : {}),
            [fieldName]: errorMsg,
          },
        }));
      } else {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [fieldName]: errorMsg,
        }));
      }
    }
  }

  function handleFilterChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, filter_value: string) {
    const value = e.target.value;
    setQuantityFilter((prevFilter) => ({
      ...prevFilter,
      [filter_value]: value,
    }));
  }

  return (
    <main style={{display : "flex"}}>
      {/* common form */}
      <div style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        <CommonForm 
          formJson={ProductMaster} 
          onClick={handleClick} 
          fieldData={productData}
          onFormChange={handleChange}
          tableData={table}
          dropDownData={dropDownData}
          onTableChange={handleTableChange}
          errors={errors}
        />
        {/* <h2>table values</h2> */}
        {/* <pre>{JSON.stringify(table, null, 2)}</pre> */}
        
        
        <h2>FILLED VALUES</h2>
        {submittedValues ? (
          <pre>{JSON.stringify(submittedValues, null, 2)}</pre>
        ) : (
          <p>content after submission</p>
        )}
        <br />
      </div>

      {/* common table */}
      <div style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        <h2>PRODUCT TABLE</h2>
        <br />
        <CommonTable 
          data={data} 
          columns={columns} 
          filter={filter}
          quantityFilter={quantityFilter}
          onFilterChange={handleFilterChange}
      />
      </div>
    </main>
  );
} 