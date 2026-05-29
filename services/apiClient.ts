import axios from 'axios';

const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace(/\/$/, '') + '/';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (typeof window === 'undefined') {
        return Promise.reject(error);
      }

      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token;
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise((resolve, reject) => {
        axios
          .post(`${BASE_URL}auth/refresh`, { refreshToken })
          .then(({ data }) => {
            if (!data.success) {
              throw new Error('Refresh failed');
            }
            const newToken = data.data.token;
            localStorage.setItem('token', newToken);
            api.defaults.headers.common['Authorization'] = 'Bearer ' + newToken;
            originalRequest.headers['Authorization'] = 'Bearer ' + newToken;
            processQueue(null, newToken);
            resolve(api(originalRequest));
          })
          .catch((err) => {
            processQueue(err, null);
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }

    return Promise.reject(error);
  }
);

// Maintain compatibility with existing code using 'apiClient'
export const apiClient = async (endpoint: string, options: any = {}) => {
  const method = options.method || 'GET';
  const url = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
  
  let data = options.data;
  if (options.body) {
    if (options.body instanceof FormData) {
      data = options.body;
    } else if (typeof options.body === 'string') {
      try {
        data = JSON.parse(options.body);
      } catch (e) {
        data = options.body;
      }
    } else {
      data = options.body;
    }
  }

  const requestHeaders = { ...options.headers };
  if (data instanceof FormData) {
    requestHeaders['Content-Type'] = 'multipart/form-data';
  }

  try {
    const response = await api({
      url,
      method,
      data,
      headers: requestHeaders,
    });
    
    // Axios returns the data in the 'data' field. 
    // To maintain compatibility with fetch's response object, we wrap it.
    return {
      ok: true,
      status: response.status,
      json: async () => response.data,
      data: response.data,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        ok: false,
        status: error.response.status,
        json: async () => error.response.data,
        data: error.response.data,
      };
    }
    throw error;
  }
};
