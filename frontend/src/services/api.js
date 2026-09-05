const cleanBaseUrl = (raw) => {
  if (!raw) {
    if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      return 'http://localhost:4000/api';
    }
    return 'https://expense-tracker-pocketify-1.onrender.com/api';
  }
  let url = raw.trim();
  // Prepend https:// if user omitted protocol
  if (!/^https?:\/\//i.test(url) && !url.startsWith('/')) {
    url = `https://${url}`;
  }
  // Remove trailing slashes
  url = url.replace(/\/+$/, '');
  // Automatically append /api if omitted
  if (!url.endsWith('/api')) {
    url = `${url}/api`;
  }
  return url;
};

class ApiService {
  constructor() {
    this._baseUrl = null;
  }

  get baseUrl() {
    return cleanBaseUrl(import.meta.env.VITE_API_URL);
  }

  getToken() {
    return localStorage.getItem('pocketify_token') || sessionStorage.getItem('pocketify_token');
  }

  setToken(token, remember = true) {
    if (token) {
      if (remember) {
        localStorage.setItem('pocketify_token', token);
        sessionStorage.removeItem('pocketify_token');
      } else {
        sessionStorage.setItem('pocketify_token', token);
        localStorage.removeItem('pocketify_token');
      }
    } else {
      localStorage.removeItem('pocketify_token');
      sessionStorage.removeItem('pocketify_token');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const token = this.getToken();

    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // Special handling for binary excel downloads
      if (options.isBlob) {
        if (!response.ok) {
          throw new Error(`Failed to download report (${response.status})`);
        }
        return await response.blob();
      }

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error on [${options.method || 'GET'} ${endpoint}]:`, error.message, 'Target URL:', url);
      if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
        throw new Error(`Cannot reach server at ${this.baseUrl}. Check Render backend status or wait ~50s for free-tier wake-up.`);
      }
      throw error;
    }
  }

  // Auth Endpoints
  async register(name, email, password, remember = true) {
    const res = await this.request('/users/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    if (res.token) this.setToken(res.token, remember);
    return res;
  }

  async login(email, password, remember = true) {
    const res = await this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.token) this.setToken(res.token, remember);
    return res;
  }

  async getCurrentUser() {
    return this.request('/users/me');
  }

  async updateProfile(name, email) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, email }),
    });
  }

  async updatePassword(currentPassword, newPassword) {
    return this.request('/users/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  // Dashboard Overview
  async getDashboard(range = 'monthly') {
    return this.request(`/dashboard?range=${range}`);
  }

  // Incomes
  async getIncomes() {
    return this.request('/income/get');
  }

  async addIncome(incomeData) {
    return this.request('/income/add', {
      method: 'POST',
      body: JSON.stringify(incomeData),
    });
  }

  async updateIncome(id, incomeData) {
    return this.request(`/income/update/${id}`, {
      method: 'PUT',
      body: JSON.stringify(incomeData),
    });
  }

  async deleteIncome(id) {
    return this.request(`/income/delete/${id}`, {
      method: 'DELETE',
    });
  }

  async downloadIncomeExcel() {
    const blob = await this.request('/income/downloadexcel', { isBlob: true });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pocketify_Income_${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  }

  // Expenses
  async getExpenses() {
    return this.request('/expense/get');
  }

  async addExpense(expenseData) {
    return this.request('/expense/add', {
      method: 'POST',
      body: JSON.stringify(expenseData),
    });
  }

  async updateExpense(id, expenseData) {
    return this.request(`/expense/update/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expenseData),
    });
  }

  async deleteExpense(id) {
    return this.request(`/expense/delete/${id}`, {
      method: 'DELETE',
    });
  }

  async downloadExpenseExcel() {
    const blob = await this.request('/expense/downloadexcel', { isBlob: true });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pocketify_Expenses_${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  }
}

export const api = new ApiService();
export default api;
