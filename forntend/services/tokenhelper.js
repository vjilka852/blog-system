

export const getAccessToken = () => {
  return sessionStorage.getItem('accessToken');
};

export const setAccessToken = (token) => {
  sessionStorage.setItem('accessToken', token);
};

export const getRefreshToken = () => {
  return sessionStorage.getItem('refreshToken');
};

export const getType = (value, body) => {
  if (value.params) {
    return { params: body };
  } else if (value.query) {
    return { query: body };
  }
  return {};
};
