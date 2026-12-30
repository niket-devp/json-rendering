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
    
      <div style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        {tableData.map((row) => (
          
          <div key={row[0].key} style={{ display: "flex" }}>
              {row.map((cell, cellIndex) => (
                <div key={cellIndex} style={{borderColor: "white",  borderWidth: "1px",borderStyle: "solid"}}>
                    {(cellIndex != 0)?
                      <div>                       
                        {
                          (cellIndex == 1) ? (
                            <ProductSearch
                              products={dropDownData}
                              value={cell.product}
                              onSelect={(value) => onTableChange("addData", row[0].key,"product",value)}
                            />
                          ) 
                          :
                            <input type="text" onChange={(e)=>onTableChange("addData", row[0].key, Object.keys(cell)[0], e.target.value)}/>
                        }
                      </div>
                    :null
                    }
                </div>
              ))}
              <input type="button" onClick={()=>onTableChange("remove",row[0].key)} value={`X${row[0].key}`}/>
          </div>
        ))}
        
        <input type="button" onClick={()=>onTableChange("addLine")} value="Add Line"/>
      </div>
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
