const API = "http://localhost:8080";

// Đọc mã CSRF trong cookie
function readCsrf() {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith("XSRF-TOKEN="))
    ?.split("=")[1];
}

export async function post(path: string, body?: unknown) {
  // Lần đầu vào web chưa có mã: gọi một GET để gateway phát
  if (!readCsrf()) {
    await fetch(`${API}/api/users/me`, { credentials: "include" });
  }
  return fetch(API + path, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": readCsrf() ?? "",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

}

export function get(path: string) {
  return fetch(API + path, { credentials: "include" });
}


export async function put(path: string, body?: unknown) {
  // Lần đầu vào web chưa có mã: gọi một GET để gateway phát
  if (!readCsrf()) {
    await fetch(`${API}/api/users/me`, { credentials: "include" });
  }
    return fetch(API + path, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": readCsrf() ?? "",
    },
    body: body === undefined ? undefined : JSON.stringify(body),   // vào trong này
  });
}
