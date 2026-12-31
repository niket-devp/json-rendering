"use client";
import ProductSearch from "../ProductSearch/ProductSearch";
export default function CommonForm({ formJson, onClick, fieldData, onFormChange, tableData, dropDownData, onTableChange }) {
  const fields = formJson || [];

  function renderField(field) {
    const fieldId = `field-${field.fieldname}`;
    const options = field.options || [];

    if (field.type === "checkbox") {
      return (
        <label htmlFor={fieldId}>
          <input
            checked={Boolean(fieldData?.[field.fieldname])}
            id={fieldId}
            name={field.fieldname}
            onChange={(e) => onFormChange?.(e, field, field.fieldname)}
            required={field.required}
            type="checkbox"
          />{" "}
          <span>{field.label}</span>
        </label>
      );
    }

    if (field.type === "radio") {
      return (
        <fieldset>
          <legend>{field.label}</legend>
          {options.map((option) => {
            const optionId = `${fieldId}-${option.value}`;
            return (
              <label
                htmlFor={optionId}
                key={option.value}
                style={{ marginRight: "1rem" }}
              >
                <input
                  checked={fieldData?.[field.fieldname] === option.value}
                  id={optionId}
                  name={field.fieldname}
                  onChange={(e) => onFormChange?.(e, field, field.fieldname)}
                  required={field.required}
                  type="radio"
                  value={option.value}
                />{" "}
                <span>{option.label}</span>
              </label>
            );
          })}
        </fieldset>
      );
    }

    if (field.type === "select" || field.type === "dropdown") {
      return (
        <select
          id={fieldId}
          name={field.fieldname}
          onChange={(e) => onFormChange?.(e, field, field.fieldname)}
          required={field.required}
          value={fieldData?.[field.fieldname] ?? ""}
        >
          <option value="" disabled>
            {field.placeholder || "Choose an option"}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "button") {
      return <input type="submit" onClick={(e) => {
        e.preventDefault();
        onClick?.(field, fieldData);
      }} value={field.label} />;
    }

    if (field.type === "tabs"){
      return (
        <div style={{display : "flex"}}>
          {field.child.map((tab, index) => (
            <div key={tab.fieldname}>
              <h3>{tab.label}</h3>
                  <CommonForm
                    key={index}
                    formJson={tab.child} 
                    onClick={onClick} 
                    fieldData={fieldData}
                    onFormChange={onFormChange}
                    tableData={tableData}
                    dropDownData={dropDownData}
                    onTableChange={onTableChange}
                />    
            </div>
          ))}
        </div>
      );
    }
    return (
      <input
        id={fieldId}
        name={field.fieldname}
        type={field.type || "text"}
        value={fieldData?.[field.fieldname] ?? ""}
        onChange={(e) => onFormChange?.(e, field, field.fieldname)}
        placeholder={field.placeholder}
        required={field.required}
      />
    );
  }

  return (
    <div>
    
      {/* 3*3 grid */}
      {/* <div style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        {tableData.map((row) => (
          <div key={row.key} style={{ display: "flex" }}>
              {Object.keys(row).map((colKey) => {
                if (colKey === "key") {
                  return null;
                }

                return (
                  <div key={colKey} style={{borderColor: "white", borderWidth: "1px", borderStyle: "solid"}}>
                    {colKey === "product" ? (
                      <ProductSearch
                        products={dropDownData}
                        value={row.product}
                        onSelect={(value) => onTableChange("addData", row.key, "product", value)}
                      />
                    ) : (
                      <input type="text" value={row[colKey]} onChange={(e) => onTableChange("addData", row.key, colKey, e.target.value)} />
                    )}
                  </div>
                );
              })}
              <input type="button" onClick={() => onTableChange("remove", row.key)} value={`X${row.key}`}/>
          </div>
        ))}
        
        <input type="button" onClick={() => onTableChange("addLine")} value="Add Line"/>
      </div> */}

      {/* commonform (nested) */}
      <div style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        {fields.map((field) => {
          return (
            <div key={field.fieldname} style={{ marginBottom: "1rem" }}>
              {field.showLabel && (
                <label htmlFor={`field-${field.fieldname}`}>
                  {field.label} :{" "}
                </label>
              )}
              {renderField(field)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
