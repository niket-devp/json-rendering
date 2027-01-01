"use client";
import ProductSearch from "../ProductSearch/ProductSearch";
export default function CommonForm({ formJson, onClick, fieldData, onFormChange, tableData, dropDownData, onTableChange, bodyClassname = "", errors = {} }) {
  const fields = formJson || [];

  function renderField(field) {
    const name = field.fieldname || field.fieldName;
    const type = field.type || field.fieldType;
    const required = field.required ?? field.isRequired;
    const fieldId = `field-${name}`;
    const options = field.options || [];

    if (field.sectionType === "body") {
      return (
        <CommonForm
          formJson={field.child}
          onClick={onClick}
          fieldData={fieldData}
          onFormChange={onFormChange}
          tableData={tableData}
          dropDownData={dropDownData}
          onTableChange={onTableChange}
          bodyClassname={field.bodyClassname}
          errors={errors}
        />
      );
    }

    if (type === "checkbox") {
      return (
        <label htmlFor={fieldId}>
          <input
            checked={Boolean(fieldData?.[name])}
            id={fieldId}
            name={name}
            onChange={(e) => onFormChange?.(e, field, name)}
            required={required}
            type="checkbox"
          />{" "}
          <span>{field.label}</span>
        </label>
      );
    }

    if (type === "radio") {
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
                  checked={fieldData?.[name] === option.value}
                  id={optionId}
                  name={name}
                  onChange={(e) => onFormChange?.(e, field, name)}
                  required={required}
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

    if (type === "select" || type === "dropdown") {
      return (
        <select
          id={fieldId}
          name={name}
          onChange={(e) => onFormChange?.(e, field, name)}
          required={required}
          value={fieldData?.[name] ?? ""}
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

    if (type === "button") {
      return <input type="submit" onClick={(e) => {
        e.preventDefault();
        onClick?.(field, fieldData);
      }} value={field.label} />;
    }

    if (type === "tabs") {
      const tabs = field.child || [];
      const activeTabName = fieldData?.tab || tabs[0]?.fieldname;
      const activeTab = tabs.find((tab) => tab.fieldname === activeTabName) || tabs[0];

      return (
        <div>
          <div style={{ display: "flex", gap: "8px"}}>
            {tabs.map((tab) => {
              const tabHasError = Object.values(errors?.[tab.fieldname] || {}).some(Boolean);
              return (
                <button key={tab.fieldname} type="button" 
                  onClick={() => onFormChange?.({ target: { value: tab.fieldname } }, tab, "tab") }
                  style={{ border: "1px solid white" }}
                >
                  {tab.label}
                  {tabHasError && <span style={{ color: "red" }}> *</span>}
                </button>
              );
            })}
          </div>
          {activeTab && (
            <CommonForm
              key={activeTab.fieldname}
              formJson={activeTab.child}
              onClick={onClick}
              fieldData={fieldData?.[activeTab.fieldname] || {}}
              onFormChange={(e, childField, childFieldName) => onFormChange?.(e, childField, childFieldName, activeTab.fieldname)}
              tableData={tableData}
              dropDownData={dropDownData}
              onTableChange={onTableChange}
              errors={errors?.[activeTab.fieldname] || {}}
            />
          )}
        </div>
      );
    }

    const inputType = type === "input" ? field.inputType || "text" : type || "text";
    return (
      <input
        id={fieldId}
        name={name}
        type={inputType}
        value={fieldData?.[name] ?? ""}
        onChange={(e) => onFormChange?.(e, field, name)}
        placeholder={field.placeholder}
        required={required}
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
      <div className={bodyClassname} style={{ width: "fit-content", height: "fit-content", borderWidth: "2px",borderStyle: "solid",borderColor: "white", padding: "10px", marginBottom: "20px" }}>
        {fields.map((field, index) => {
          const name = field.fieldname || field.fieldName;
          const showLabel = field.showLabel ?? (field.sectionType !== "body" && field.type !== "button" && Boolean(field.label));

          return (
            <div key={name || index} style={{ marginBottom: "1rem" }}>
              {showLabel && (
                <label htmlFor={`field-${name}`}>
                  {field.label} :{" "}
                </label>
              )}
              {renderField(field)}
              {typeof errors?.[name] === "string" && errors[name] && (
                <p style={{ color: "red", fontSize: "12px", margin: "4px 0 0" }}>
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
