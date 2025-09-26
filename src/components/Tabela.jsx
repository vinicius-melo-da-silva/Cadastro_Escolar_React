export default function Tabela({ columns = [], rows = [] }) {
  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            {columns.map((col) => (<th key={col.key || col}>{col.label || col}</th>))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} style={{ opacity: 0.6 }}> Sem dados </td>
            </tr>
          )}

          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (<td key={col.key || col}> {row[col.key || col]} </td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}