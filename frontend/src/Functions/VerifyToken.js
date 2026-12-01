async function VerifyToken(navigate) {
  try {
    const res = await fetch('http://localhost:8000/auth/me', {
      method: 'GET',
      credentials: 'include',
    });
    if (!res.ok) {
      throw new Error('Session invalid');
    }
    return await res.json();
  } catch (error) {
    localStorage.removeItem('role');
    localStorage.removeItem('token');
    if (navigate) navigate('/login');
    return null;
  }
}

export default VerifyToken;
