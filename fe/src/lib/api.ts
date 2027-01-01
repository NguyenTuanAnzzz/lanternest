const API = "http://localhost:8080";

// Đọc mã CSRF trong cookie
function readCsrf() {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith("XSRF-TOKEN="))
    ?.split("=")[1];
}

// Xin access token mới. Nhiều request cùng hết hạn thì dùng chung một lần gọi
let refreshing: Promise<boolean> | null = null;

function refresh() {
  refreshing ??= fetch(API + "/api/auth/refresh", {
    method: "POST",
    credentials: "include",
    headers: { "X-XSRF-TOKEN": readCsrf() ?? "" },
  })
    // 409: tab khác vừa làm mới xong, cookie mới đã có
    .then((r) => r.ok || r.status === 409)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

// Gặp 401 thì làm mới token rồi gửi lại đúng một lần
async function request(path: string, init: RequestInit) {
  const response = await fetch(API + path, init);
  if (response.status !== 401 || path.startsWith("/api/auth/")) {
    return response;
  }
  return (await refresh()) ? fetch(API + path, init) : response;
}

export function get(path: string) {
  return request(path, { credentials: "include" });
}

export async function post(path: string, body?: unknown) {
  // Lần đầu vào web chưa có mã: gọi một GET để gateway phát
  if (!readCsrf()) {
    await fetch(`${API}/api/users/me`, { credentials: "include" });
  }
  return request(path, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": readCsrf() ?? "",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

export async function put(path: string, body?: unknown) {
  // Lần đầu vào web chưa có mã: gọi một GET để gateway phát
  if (!readCsrf()) {
    await fetch(`${API}/api/users/me`, { credentials: "include" });
  }
  return request(path, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": readCsrf() ?? "",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}