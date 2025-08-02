import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from './services/api';
import { DataContext } from './context/DataProvider';

const loginInitialValues = {
  email: '',
  password: ''
};

const signupInitialValues = {
  name: '',
  email: '',
  password: ''
};

export default function Login({ setIsUserAuthenticated }) {
  const [login, setLogin] = useState(loginInitialValues);
  const [signup, setSignup] = useState(signupInitialValues);
  const [error, setError] = useState('');
  const [account, toggleAccount] = useState('login');

  const navigate = useNavigate();
  const { setAccount } = useContext(DataContext);

  useEffect(() => {
    setError('');
  }, [login, signup]);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    if (account === 'login') {
      setLogin({ ...login, [name]: value });
    } else {
      setSignup({ ...signup, [name]: value });
    }
  };

  const loginUser = async (e) => {
  e.preventDefault();
  const response = await API.userLogin(login);
  if (response?.isSuccess) {
    sessionStorage.setItem('accessToken', `Bearer ${response.data.accessToken}`);
    setIsUserAuthenticated(true);
    navigate('/');
  } else {
    setError('Login failed. Try again.');
  }
};


  const signupUser = async (e) => {
    e.preventDefault();
    try {
      const response = await API.userSignup(signup);
      if (response?.isSuccess) {
        setSignup(signupInitialValues);
        toggleAccount('login');
      } else {
        setError('Signup failed. Try again.');
      }
    } catch (error) {
      console.error('Signup Error:', error);
      setError('Signup failed. Please try again.');
    }
  };

  const toggleSignup = () => {
    toggleAccount(account === 'signup' ? 'login' : 'signup');
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold text-gray-900">
          {account === 'login' ? 'Login to your account' : 'Sign up'}
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form className="space-y-6" onSubmit={account === 'login' ? loginUser : signupUser}>
          {account === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-900">Name</label>
              <input
                name="name"
                type="text"
                required
                value={signup.name}
                onChange={onInputChange}
                className="block w-full rounded-md px-3 py-1.5 border"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-900">Email</label>
            <input
              name="email"
              type="email"
              required
              value={account === 'login' ? login.email : signup.email}
              onChange={onInputChange}
              className="block w-full rounded-md px-3 py-1.5 border"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900">Password</label>
            <input
              name="password"
              type="password"
              required
              value={account === 'login' ? login.password : signup.password}
              onChange={onInputChange}
              className="block w-full rounded-md px-3 py-1.5 border"
            />
          </div>

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded-md"
            >
              {account === 'login' ? 'Login' : 'Sign Up'}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-sm text-gray-500">
          {account === 'login' ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={toggleSignup} className="text-blue-600 hover:underline ml-1">
            {account === 'login' ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
