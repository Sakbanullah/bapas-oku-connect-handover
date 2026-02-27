const API_URL = "http://localhost:5000/api";

// Users
export const userAPI = {
  getAll: () => fetch(`${API_URL}/users`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/users/${id}`).then((res) => res.json()),
  login: (username: string, password: string) =>
    fetch(`${API_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/users/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Berita
export const beritaAPI = {
  getAll: () => fetch(`${API_URL}/berita`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/berita/${id}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/berita`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/berita/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/berita/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Pegawai
export const pegawaiAPI = {
  getAll: () => fetch(`${API_URL}/pegawai`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/pegawai/${id}`).then((res) => res.json()),
  getByKategori: (kategori: string) =>
    fetch(`${API_URL}/pegawai/kategori/${kategori}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/pegawai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/pegawai/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/pegawai/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Klien
export const klienAPI = {
  getAll: () => fetch(`${API_URL}/klien`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/klien/${id}`).then((res) => res.json()),
  getByType: (type: string) => fetch(`${API_URL}/klien/type/${type}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/klien`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/klien/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/klien/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Jobs
export const jobAPI = {
  getAll: () => fetch(`${API_URL}/jobs`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/jobs/${id}`).then((res) => res.json()),
  getByAssignedTo: (userId: string) =>
    fetch(`${API_URL}/jobs/assigned-to/${userId}`).then((res) => res.json()),
  getByStatus: (status: string) =>
    fetch(`${API_URL}/jobs/status/${status}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/jobs/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Activity Logs
export const activityLogAPI = {
  getAll: () => fetch(`${API_URL}/activity-logs`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/activity-logs/${id}`).then((res) => res.json()),
  getByUser: (user: string) =>
    fetch(`${API_URL}/activity-logs/user/${user}`).then((res) => res.json()),
  getByModule: (module: string) =>
    fetch(`${API_URL}/activity-logs/module/${module}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/activity-logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/activity-logs/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Kode Tipe / Tipe Surat (alias endpoints)
export const kodeTipeAPI = {
  getAll: () => fetch(`${API_URL}/tipe-surat`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/tipe-surat/${id}`).then((res) => res.json()),
  getByBukuId: (bukuId: string) =>
    fetch(`${API_URL}/tipe-surat/buku/${bukuId}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/tipe-surat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/tipe-surat/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/tipe-surat/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Buku Surat
export const bukuSuratAPI = {
  getAll: () => fetch(`${API_URL}/bukusurat`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/bukusurat/${id}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/bukusurat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/bukusurat/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/bukusurat/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Surat Masuk
export const suratMasukAPI = {
  getAll: () => fetch(`${API_URL}/surat-masuk`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/surat-masuk/${id}`).then((res) => res.json()),
  create: (data: FormData) =>
    fetch(`${API_URL}/surat-masuk`, {
      method: "POST",
      body: data,
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/surat-masuk/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/surat-masuk/${id}`, { method: "DELETE" }).then((res) => res.json()),
};

// Surat Keluar
export const suratKeluarAPI = {
  getAll: () => fetch(`${API_URL}/surat-keluar`).then((res) => res.json()),
  getById: (id: string) => fetch(`${API_URL}/surat-keluar/${id}`).then((res) => res.json()),
  create: (data: any) =>
    fetch(`${API_URL}/surat-keluar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  update: (id: string, data: any) =>
    fetch(`${API_URL}/surat-keluar/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((res) => res.json()),
  delete: (id: string) =>
    fetch(`${API_URL}/surat-keluar/${id}`, { method: "DELETE" }).then((res) => res.json()),
};
