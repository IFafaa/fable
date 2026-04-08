import axios from "axios";

const BASE_URL = "http://localhost:3847";

export const httpClient = axios.create({ baseURL: BASE_URL });

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("fable:token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export class HttpClient {
  get<T>(url: string) {
    return httpClient.get<T>(url).then((r) => r.data);
  }
  post<T>(url: string, data?: unknown) {
    return httpClient.post<T>(url, data).then((r) => r.data);
  }
  put<T>(url: string, data?: unknown) {
    return httpClient.put<T>(url, data).then((r) => r.data);
  }
  patch<T>(url: string, data?: unknown) {
    return httpClient.patch<T>(url, data).then((r) => r.data);
  }
  delete<T>(url: string) {
    return httpClient.delete<T>(url).then((r) => r.data);
  }
}

export const http = new HttpClient();
