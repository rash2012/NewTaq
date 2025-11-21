// src/api/dbAdapter.js
import { nodeAdapter } from './localSqlAdapters/nodeAdapter';
import { webAdapter, initWebAdapter } from './localSqlAdapters/webAdapter';
import { capacitorAdapter } from './localSqlAdapters/capacitorAdapter';

let adapter = null;

/**
 * initDb({ platform: 'auto'|'web'|'electron'|'mobile', wasmUrl })
 */
export async function initDb(opts = { platform: 'auto', wasmUrl: '/sql-wasm.wasm', initialDump: null }) {
  const platform = opts.platform === 'auto'
    ? (typeof window !== 'undefined' ? (window?.process?.type ? 'electron' : 'web') : 'node')
    : opts.platform;

  if (platform === 'electron' || platform === 'node') {
    adapter = nodeAdapter;
  } else if (platform === 'mobile') {
    adapter = capacitorAdapter;
  } else {
    // web
    await initWebAdapter(opts.wasmUrl, opts.initialDump);
    adapter = webAdapter;
  }
  return adapter;
}

export const dbAdapter = {
  run: (...args) => adapter.run(...args),
  all: (...args) => adapter.all(...args),
  get: (...args) => adapter.get ? adapter.get(...args) : null
};
