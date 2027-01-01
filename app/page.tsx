"use client";

import { useState } from "react";
import CommonForm from "../components/shared/CommonForm/CommonForm";
import CommonTable from "../components/shared/CommonTable/CommonTable";
import { ProductMaster } from "../commonjson/productMasterForm";
import { data, columns, filter } from "../commonjson/productTable";

export default function Home() {

  const tabsField = ProductMaster.find((item) => "type" in item && item.type === "tabs");
  const defaultTab =
    tabsField && "child" in tabsField && tabsField.child?.[0] && "fieldname" in tabsField.child[0]
      ? tabsField.child[0].fieldname
      : "";

  const [submittedValues, setSubmittedValues] = useState<Record<string, string | number | boolean | Record<string, string | number | boolean>> | null>(null);
  const [productData, setProductData] = useState<Record<string, string | number | boolean | Record<string, string | number | boolean>>>( defaultTab ? { tab: defaultTab } : {} );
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

  function handleClick(field: any, values: Record<string, string | number | boolean | Record<string, string | number | boolean>>) {
    setSubmittedValues(values);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: any, fieldName: string, tabName?: string) {
    const value = e.target.value;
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
  }

  function handleFilterChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, filter_value: string) {
    const value = e.target.value;
    setQuantityFilter((prevFilter) => ({
      ...prevFilter,
      [filter_value]: e.target.value,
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