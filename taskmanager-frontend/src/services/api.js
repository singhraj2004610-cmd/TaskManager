const API_BASE_URL = 'http://localhost:5104/api'


export async function registerUser(
  fullName,
  email,
  phoneNumber,
  password,
  confirmPassword
) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fullName,
      email,
      phoneNumber,
      password,
      confirmPassword,
    }),
  })

  const data = await response.text()

  if (!response.ok) {
    throw new Error(data)
  }

  return data
}

export async function verifyEmailOtp(email, otp) {
  const response = await fetch(`${API_BASE_URL}/auth/verify-email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      otp,
    }),
  })

  const data = await response.text()

  if (!response.ok) {
    throw new Error(data)
  }

  return data
}


export async function resendRegistrationOtp(email) {
  const response = await fetch(
    `${API_BASE_URL}/auth/resend-registration-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      }),
    }
  );

  const data = await response.text();

  if (!response.ok) {
    throw new Error(data);
  }

  return data;
}



export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  })

  const responseText = await response.text()
  let data

  try {
    data = JSON.parse(responseText)
  } catch {
    data = responseText
  }

  if (!response.ok) {
    const errorMessage =
      typeof data === 'string' ? data : data?.message || data?.title

    throw new Error(errorMessage || 'Login failed.')
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Invalid response from server.')
  }

  return data
}

export async function forgotPassword(email) {
  const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  })

  const data = await response.text()

  if (!response.ok) {
    throw new Error(data)
  }

  return data
}

export async function resendResetOtp(email) {
  const response = await fetch(
    `${API_BASE_URL}/auth/resend-reset-otp`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    }
  );

  const data = await response.text();

  if (!response.ok) {
    throw new Error(data);
  }

  return data;
}

export async function verifyResetOtp(email, otp) {
  const response = await fetch(`${API_BASE_URL}/auth/verify-reset-otp`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
  })

  const data = await response.text()

  if (!response.ok) {
    try {
      const errorData = JSON.parse(data)

      throw new Error(
        typeof errorData === 'string'
          ? errorData
          : errorData.title || errorData.message || 'OTP verification failed.'
      )
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error(data || 'OTP verification failed.')
      }

      throw error
    }
  }

  return JSON.parse(data)
}

export async function resetPassword(
  email,
  resetToken,
  newPassword,
  confirmPassword
) {
  const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      resetToken,
      newPassword,
      confirmPassword,
    }),
  })

  const data = await response.text()

  if (!response.ok) {
    throw new Error(data)
  }

  return data
}

export async function getCurrentUser(token) {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Your session is invalid or expired.')
  }

  return await response.json()
}

export async function getTasks(
  token,
  pageNumber = 1,
  pageSize = 10,
  isCompleted = null,
  search = ''
) {
  const params = new URLSearchParams();

  params.append('pageNumber', pageNumber);
  params.append('pageSize', pageSize);

  if (isCompleted !== null) {
    params.append('isCompleted', isCompleted);
  }

  if (search.trim() !== '') {
    params.append('search', search);
  }

  const response = await fetch(
    `${API_BASE_URL}/tasks?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch tasks.');
  }

  return await response.json();
}

export async function createTask(token, task) {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.title || 'Failed to create task.')
  }

  return data
}

export async function updateTask(token, taskId, task) {
  const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.title || 'Failed to update task.')
  }

  return data
}

export async function deleteTask(token, taskId) {
  const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to delete task.')
  }
}