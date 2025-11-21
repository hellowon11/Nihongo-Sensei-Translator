// Auto-detect API base URL
const getAPIBase = () => {
  // Check for environment variable first (for production)
  if (typeof window !== 'undefined') {
    // Use environment variable if available
    const envApiBase = import.meta.env.VITE_API_BASE_URL || import.meta.env.API_BASE_URL;
    if (envApiBase) {
      return envApiBase;
    }
    
    const hostname = window.location.hostname;
    // Production: use same origin
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
      return `${window.location.origin}/api`;
    }
    // Development: use localhost
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:3002/api';
    }
    // If accessing via IP, use the same IP for API
    return `http://${hostname}:3002/api`;
  }
  return 'http://localhost:3002/api';
};

const API_BASE = getAPIBase();

export const userAPI = {
  async createOrGet(username: string): Promise<{ userId: string; username: string }> {
    console.log(`[Frontend] Attempting to login with username: ${username}`);
    console.log(`[Frontend] API Base URL: ${API_BASE}`);
    
    try {
      const response = await fetch(`${API_BASE}/user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      
      console.log(`[Frontend] Response status: ${response.status}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`[Frontend] API Error: ${response.status} - ${errorText}`);
        throw new Error(`Failed to create/get user: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      console.log(`[Frontend] Login successful:`, data);
      return data;
    } catch (error: any) {
      console.error(`[Frontend] Login error:`, error);
      console.error(`[Frontend] Error message:`, error.message);
      console.error(`[Frontend] API Base URL was: ${API_BASE}`);
      throw error;
    }
  }
};

export const notebookAPI = {
  async getAll(userId: string): Promise<any[]> {
    const response = await fetch(`${API_BASE}/notebook/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch notebook');
    return response.json();
  },

  async add(userId: string, item: any): Promise<any> {
    const response = await fetch(`${API_BASE}/notebook/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    if (!response.ok) throw new Error('Failed to save to notebook');
    return response.json();
  },

  async remove(userId: string, id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/notebook/${userId}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to remove from notebook');
  }
};

export const historyAPI = {
  async getAll(userId: string): Promise<any[]> {
    const response = await fetch(`${API_BASE}/history/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch history');
    return response.json();
  },

  async sync(userId: string, history: any[]): Promise<any[]> {
    const response = await fetch(`${API_BASE}/history/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history })
    });
    if (!response.ok) throw new Error('Failed to sync history');
    const data = await response.json();
    return data.history;
  }
};

