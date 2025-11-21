// src/api/localSqlAdapters/capacitorAdapter.js
// مبدئي: واجهة لاستخدام capacitor-sqlite plugin.
// عند البناء للهاتف، ثبت plugin واتبع المستندات الخاصة به.

export const capacitorAdapter = {
  async run(sql, params = []) {
    const { CapacitorSQLite } = await import('@capacitor-community/sqlite');
    await CapacitorSQLite.open({ database: 'school_app' });
    const res = await CapacitorSQLite.execute({ statements: sql });
    await CapacitorSQLite.close({ database: 'school_app' });
    return res;
  },
  // all/get يمكن تنفيذ استعلامات SELECT وإرجاع النتيجة وفقًا للـ plugin.
};
