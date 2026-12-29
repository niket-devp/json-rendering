"use client";

export default function CommonForm({ formJson, onClick, fieldData, OnChange }) {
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
            onChange={(e) => OnChange?.(field.fieldname, e.target.checked)}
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
                  onChange={() => OnChange?.(field.fieldname, option.value)}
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
          onChange={(e) => OnChange?.(field.fieldname, e.target.value)}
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
      return <input type="submit" value={field.label} />;
    }

    return (
      <input
        id={fieldId}
        name={field.fieldname}
        type={field.type || "text"}
        value={fieldData?.[field.fieldname] ?? ""}
        onChange={(e) => OnChange?.(field.fieldname, e.target.value)}
        placeholder={field.placeholder}
        required={field.required}
      />
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onClick?.(fieldData);
      }}
    >
      <div>
        {fields.map((field) => {
          const showTopLabel =
            field.showLabel &&
            field.type !== "checkbox" &&
            field.type !== "radio";

          return (
            <div key={field.fieldname} style={{ marginBottom: "1rem" }}>
              {showTopLabel && (
                <label htmlFor={`field-${field.fieldname}`}>
                  {field.label} :{" "}
                </label>
              )}
              {renderField(field)}
            </div>
          );
        })}
      </div>
    </form>
  );
}
