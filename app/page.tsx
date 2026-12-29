"use client";

import { useState } from "react";
import CommonForm from "../components/shared/CommonForm/CommonForm";
import CommonTable from "../components/shared/CommonTable/CommonTable";
import { ProductMaster } from "../commonjson/productMasterForm";
import { data, columns, filter } from "../commonjson/productTable";

export default function Home() {

  const [submittedValues, setSubmittedValues] = useState<Record<string, string | number | boolean> | null>(null);
  const [productData, setProductData] = useState<Record<string, string | number | boolean>>({});
  const [quantityFilter, setQuantityFilter] = useState<Record<string, string | number | boolean>>({});

  function handleClick(field: any, values: Record<string, string | number | boolean>) {
    setSubmittedValues(values);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, field: any, fieldName: string) {
    const value = e.target instanceof HTMLInputElement && field.type === "checkbox"
      ? e.target.checked
      : e.target.value;
    setProductData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  }

  function handleFilterChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, filter_value: string) {
    const value = e.target.value;
    setQuantityFilter((prevFilter) => ({
      ...prevFilter,
      [filter_value]: e.target.value,
    }));
  }

  return (
    <main>
      <CommonForm 
        formJson={ProductMaster} 
        onClick={handleClick} 
        fieldData={productData}
        OnChange={handleChange}
      />

      <h2>FILLED VALUES</h2>
      {submittedValues ? (
        <pre>{JSON.stringify(submittedValues, null, 2)}</pre>
      ) : (
        <p>content after submission</p>
      )}
      <br />
      <h2>PRODUCT TABLE</h2>
      <br />
      <CommonTable 
        data={data} 
        columns={columns} 
        filter={filter}
        quantityFilter={quantityFilter}
        onFilterChange={handleFilterChange}
      />
    </main>
  );
}