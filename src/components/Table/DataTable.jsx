// src/components/Table/DataTable.jsx
import React from 'react';

export default function DataTable({ columns = [], data = [], actions }) {
  return (
    <div className="bg-white rounded shadow overflow-auto">
      <table className="min-w-full text-right">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(col => <th key={col.key} className="p-3 text-xs text-gray-600">{col.title}</th>)}
            {actions && <th className="p-3 text-xs text-gray-600">الإجراءات</th>}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id} className="border-t last:border-b">
              {columns.map(col => <td key={col.key} className="p-3 text-sm">{row[col.key]}</td>)}
              {actions && <td className="p-3">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
