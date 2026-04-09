/*
 * Supabase data adapter scaffold
 * Mode: browser-ready
 * Safe defaults:
 * - Browser code should use SUPABASE_URL + SUPABASE_ANON_KEY only.
 * - Server-only helpers may use SUPABASE_SERVICE_ROLE_KEY.
 * - Never expose service role keys to the client bundle.
 */

const DEFAULT_SUPABASE_URL = process.env.SUPABASE_URL || "";
const DEFAULT_SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || "";
const DEFAULT_SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

function trimTrailingSlash(value) {
  return String(value || "").replace(//+$/, "");
}

function buildHeaders({ anonKey, serviceRoleKey, admin = false } = {}) {
  const key = admin ? serviceRoleKey || anonKey : anonKey;
  const headers = {
    "Content-Type": "application/json",
  };

  if (key) {
    headers.apikey = key;
    headers.Authorization = `Bearer ${key}`;
  }

  return headers;
}

function buildRequestUrl(baseUrl, path, query) {
  const url = new URL(`${trimTrailingSlash(baseUrl)}${path}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

export function createSupabaseDataAdapter(config = {}) {
  const baseUrl = trimTrailingSlash(config.url || DEFAULT_SUPABASE_URL);
  const anonKey = config.anonKey || DEFAULT_SUPABASE_ANON_KEY;
  const serviceRoleKey = config.serviceRoleKey || DEFAULT_SUPABASE_SERVICE_ROLE_KEY;

  function ready() {
    return Boolean(baseUrl && anonKey);
  }

  function browserReady() {
    return Boolean(baseUrl && anonKey);
  }

  function serverReady() {
    return Boolean(baseUrl && serviceRoleKey);
  }

  async function request({ method, path, query, body, admin = false }) {
    if (!baseUrl) {
      throw new Error("Supabase URL is missing.");
    }

    const response = await fetch(buildRequestUrl(baseUrl, path, query), {
      method,
      headers: buildHeaders({ anonKey, serviceRoleKey, admin }),
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const payload = isJson ? await response.json().catch(() => null) : await response.text();

    if (!response.ok) {
      const message = typeof payload === "string" ? payload : JSON.stringify(payload);
      throw new Error(`Supabase request failed (${response.status}): ${message}`);
    }

    return payload;
  }

  async function listRecords(table, options = {}) {
    const select = options.select || "*";
    const query = { select, ...options.query };
    return request({ method: "GET", path: `/rest/v1/${table}`, query, admin: false });
  }

  async function getRecord(table, id, options = {}) {
    const idColumn = options.idColumn || "id";
    const query = { select: options.select || "*", [idColumn]: `eq.${id}` };
    const rows = await request({ method: "GET", path: `/rest/v1/${table}`, query, admin: false });
    return Array.isArray(rows) ? rows[0] || null : rows;
  }

  async function createRecord(table, payload, options = {}) {
    return request({
      method: "POST",
      path: `/rest/v1/${table}`,
      query: options.query,
      body: payload,
      admin: Boolean(options.useServiceRole),
    });
  }

  async function updateRecord(table, id, payload, options = {}) {
    const idColumn = options.idColumn || "id";
    return request({
      method: "PATCH",
      path: `/rest/v1/${table}`,
      query: { [idColumn]: `eq.${id}`, ...options.query },
      body: payload,
      admin: Boolean(options.useServiceRole),
    });
  }

  async function deleteRecord(table, id, options = {}) {
    const idColumn = options.idColumn || "id";
    return request({
      method: "DELETE",
      path: `/rest/v1/${table}`,
      query: { [idColumn]: `eq.${id}`, ...options.query },
      admin: Boolean(options.useServiceRole),
    });
  }

  async function uploadFile(bucket, filePath, file, options = {}) {
    if (!baseUrl) {
      throw new Error("Supabase URL is missing.");
    }

    const response = await fetch(
      buildRequestUrl(baseUrl, `/storage/v1/object/${bucket}/${filePath}`, options.query),
      {
        method: options.method || "POST",
        headers: buildHeaders({ anonKey, serviceRoleKey, admin: Boolean(options.useServiceRole) }),
        body: file,
      },
    );

    if (!response.ok) {
      throw new Error(`Supabase upload failed (${response.status}).`);
    }

    return response.json().catch(() => ({ ok: true }));
  }

  function publicUrl(bucket, filePath) {
    if (!baseUrl) {
      return "";
    }

    return `${trimTrailingSlash(baseUrl)}/storage/v1/object/public/${bucket}/${filePath}`;
  }

  return {
    ready,
    browserReady,
    serverReady,
    listRecords,
    getRecord,
    createRecord,
    updateRecord,
    deleteRecord,
    uploadFile,
    publicUrl,
  };
}

export function createBrowserSupabaseAdapter(config = {}) {
  return createSupabaseDataAdapter({
    url: config.url || DEFAULT_SUPABASE_URL,
    anonKey: config.anonKey || DEFAULT_SUPABASE_ANON_KEY,
  });
}

export function createServerSupabaseAdapter(config = {}) {
  return createSupabaseDataAdapter({
    url: config.url || DEFAULT_SUPABASE_URL,
    anonKey: config.anonKey || DEFAULT_SUPABASE_ANON_KEY,
    serviceRoleKey: config.serviceRoleKey || DEFAULT_SUPABASE_SERVICE_ROLE_KEY,
  });
}