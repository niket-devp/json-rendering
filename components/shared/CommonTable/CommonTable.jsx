"use client";


export default function CommonTable({data, columns, filter, quantityFilter,onFilterChange}) 
{
    const filteredData = data.filter((row) => {

        if (quantityFilter.filter_value === "in-stock") {
            return row.quantity > 0;
        }
        else if (quantityFilter.filter_value === "out-of-stock") {
            return row.quantity === 0;
        }
        else if (quantityFilter.filter_value === "below threshold") {
            return row.quantity < 15 && row.quantity > 0;
        }

        return true;
    });

    return (
        <>
            {filter.fieldname === "Quantity Filter" ? (
                <div>
                    <div style={{ display: "flex" }}>
                        <h3>Quantity Filter</h3>

                        <select
                            value={quantityFilter.filter_value ?? ""}
                            onChange={(e) => onFilterChange(e, "filter_value")}
                        >
                            <option>- Select Quantity Filter</option>
                            {filter.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            ) : null}

            <table>
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>{column.label}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {filteredData.map((row, index) => (
                        <tr key={index}>
                            {columns.map((column) => (
                                <td key={column.key}>
                                    {row[column.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
