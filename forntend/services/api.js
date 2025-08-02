import axios from 'axios';
import { API_NOTIFICATION_MESSAGES, SERVICE_URLS } from '../constants/config';
import { getAccessToken } from '../utils/commen-utils';

const BASE_URL = 'http://localhost:8000';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Request Interceptor for adding token and query/params
axiosInstance.interceptors.request.use(
  function (config) {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.TYPE?.params) {
      config.params = config.TYPE.params;
    } else if (config.TYPE?.query) {
      config.url = `${config.url}/${config.TYPE.query}`;
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  function (response) {
    return processResponse(response);
  },
  function (error) {
    return Promise.reject(processError(error));
  }
);

// Handle Successful Response
const processResponse = (response) => {
  return {
    isSuccess: true,
    data: response.data
  };
};

// Handle Error Response
const processError = (error) => {
  return {
    isSuccess: false,
    status: error.response?.status,
    message: error.response?.data?.message || 'Something went wrong'
  };
};

// API Object
export const API = {
  userLogin: async (data) => {
    try {
      const response = await axiosInstance.post('/login', data);
      return response;
    } catch (error) {
      console.error('API ERROR (Login):', error);
      return processError(error);
    }
  },

  userSignup: async (data) => {
    try {
      const response = await axiosInstance.post('/signup', data);
      return response;
    } catch (error) {
      console.error('API ERROR (Signup):', error);
      return processError(error);
    }
  },

  getAllPosts: async ({ category }) => {
  try {
    const response = await axiosInstance.get(`/posts`, {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`
      },
      TYPE: { params: { category } }
    });
    return response;
  } catch (error) {
    console.error('API ERROR (getAllPosts):', error);
    return processError(error);
  }
},


  uploadFile: async (data) => {
    try {
      const response = await axiosInstance.post('/file/upload', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${getAccessToken()}`
        }
      });
      return response;
    } catch (error) {
      console.error('API ERROR (uploadFile):', error);
      return processError(error);
    }
  },

  createPost: async (postData) => {
  try {
    const response = await axiosInstance.post('/create', postData, {
      headers: {
        Authorization: `Bearer ${getAccessToken()}`
      }
    });
    return response;
  } catch (error) {
    console.error('API ERROR (createPost):', error);
    return processError(error);
  }
}

};
