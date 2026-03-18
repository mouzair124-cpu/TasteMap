import { useApp } from '../context/AppContext.jsx';
import { v4 as uuidv4 } from 'uuid';

export function useAuth() {
  const { state, dispatch } = useApp();

  async function login({ username, password }) {
    dispatch({ type: 'AUTH_SET_LOADING', payload: true });
    await new Promise(r => setTimeout(r, 500));
    const user = state.users.find(
      u => u.username === username && u.passwordHash === password
    );
    if (!user) {
      dispatch({ type: 'AUTH_SET_LOADING', payload: false });
      throw new Error('Invalid username or password');
    }
    const { passwordHash, ...safeUser } = user;
    dispatch({ type: 'AUTH_LOGIN', payload: safeUser });
    return safeUser;
  }

  async function signup({ username, displayName, password, bio }) {
    dispatch({ type: 'AUTH_SET_LOADING', payload: true });
    await new Promise(r => setTimeout(r, 500));
    const exists = state.users.find(u => u.username === username);
    if (exists) {
      dispatch({ type: 'AUTH_SET_LOADING', payload: false });
      throw new Error('Username already taken');
    }
    const newUser = {
      id: uuidv4(),
      username,
      displayName,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      bio: bio || '',
      followerIDs: [],
      followingIDs: [],
      passwordHash: password,
    };
    dispatch({ type: 'AUTH_SIGNUP', payload: newUser });
    return newUser;
  }

  function logout() {
    dispatch({ type: 'AUTH_LOGOUT' });
  }

  return { login, signup, logout, currentUser: state.currentUser, isAuthLoading: state.isAuthLoading };
}
