"use client";

import { useState } from "react";
import CommonForm from "../components/shared/CommonForm/CommonForm";
import { ProductMaster } from "../commonjson/productMasterForm";

export default function Home() {

  const [submittedValues, setSubmittedValues] = useState<Record<string, string | number | boolean> | null>(null);
  const [productData, setProductData] = useState<Record<string, string | number | boolean>>({});

  function handleClick(values: Record<string, string | number | boolean>) {
    setSubmittedValues(values);
  }

  function handleChange(fieldName: string, value: string | number | boolean) {
    setProductData((prevData) => ({
      ...prevData,
      [fieldName]: value,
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
    </main>
  );
}