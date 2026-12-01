async function CheckUserType(allowedRoles, navigate) {
  try {
    const userResponse = await fetch('http://localhost:8000/auth/me', {
      method: 'GET',
      credentials: 'include',
    });

    if (!userResponse.ok) {
      throw new Error('Could not authenticate');
    }

    const userData = await userResponse.json();
    localStorage.setItem('role', userData.user_type);

    if (!allowedRoles.includes(userData.user_type)) {
      if (userData.user_type === 'Pharmacy Manager') {
        navigate('/managerhome', { replace: true });
      } else if (userData.user_type === 'Pharmacist') {
        navigate('/pharmacisthome', { replace: true });
      } else if (userData.user_type === 'Cashier') {
        navigate('/cashierhome', { replace: true });
      } else if (userData.user_type === 'Pharmacy Technician') {
        navigate('/pharmtechhome', { replace: true });
      } else {
        navigate('/protected', { replace: true });
      }
      return null;
    }

    return userData;
  } catch (error) {
    localStorage.removeItem('role');
    localStorage.removeItem('token');
    navigate('/login');
    return null;
  }
}

export default CheckUserType;
