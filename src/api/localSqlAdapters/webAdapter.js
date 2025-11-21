// src/api/localSqlAdapters/webAdapter.js
// webAdapter: يستخدم sql.js (WASM) داخل المتصفح كـ fallback.
// ملاحظة: تحتاج وضع sql-wasm.wasm في /public أو تحميله من CDN.

let SQL;
let dbInstance = null;

export async function initWebAdapter(wasmUrl = '/sql-wasm.wasm', initialDump) {
  if (!SQL) {
    // dynamic import of sql.js
    const initSqlJs = (await import('sql.js')).default;
    SQL = await initSqlJs({ locateFile: () => wasmUrl });
  }
  if (initialDump) {
    dbInstance = new SQL.Database(new Uint8Array(initialDump));
  } else {
    dbInstance = new SQL.Database();
  }
}

export const webAdapter = {
  run(sql) {
    if (!dbInstance) throw new Error('Web DB not initialized');
    dbInstance.run(sql);
  },
  all(sql) {
    if (!dbInstance) throw new Error('Web DB not initialized');
    const res = dbInstance.exec(sql);
    // Convert to array of objects if possible (first stmt)
    if (!res || res.length === 0) return [];
    const columns = res[0].columns;
    return res[0].values.map(row => {
      const obj = {};
      row.forEach((v, i) => obj[columns[i]] = v);
      return obj;
    });
  },
  export() {
    if (!dbInstance) throw new Error('Web DB not initialized');
    return dbInstance.export();
  }
};
