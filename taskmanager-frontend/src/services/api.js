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
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to send OTP.");
  }

  return data;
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

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to resend OTP.");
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
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("Server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(
      data.message || "Your session is invalid or expired."
    );
  }

  return data;
}


export async function changeProfilePassword(data, token) {
  const response = await fetch(
    `${API_BASE_URL}/auth/profile/change-password`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  const text = await response.text();

  let result;

  try {
    result = JSON.parse(text);
  } catch {
    result = text;
  }

  if (!response.ok) {
    const errorMessage = Array.isArray(result)
      ? result.join('\n')
      : typeof result === 'string'
        ? result
        : result.message || result.title || 'Password change failed.';

    throw new Error(errorMessage);
  }

  return result;
}



export async function updateProfile(profileData, token) {
  const response = await fetch(`${API_BASE_URL}/auth/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(profileData),
  });

  const responseText = await response.text();

  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("The server returned an invalid response.");
    }
  }

  if (!response.ok) {
    const errorMessage =
      typeof data === "string"
        ? data
        : data?.message ||
          (Array.isArray(data)
            ? data.join(", ")
            : `Profile update failed (${response.status}).`);

    throw new Error(errorMessage);
  }

  if (!data) {
    throw new Error("The server returned an empty response.");
  }

  return data;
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


export async function getAdminDashboard(token) {
  const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("Server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data.message || "Failed to access Admin Dashboard.");
  }

  return data;
}

export async function getLandingPageContent() {
  const response = await fetch(`${API_BASE_URL}/landing-page`);

  if (!response.ok) {
    throw new Error("Failed to load landing page content.");
  }

  return await response.json();
}


export async function updateLandingPageContent(content, token) {
  if (!token) {
    throw new Error("You must be logged in as an Admin.");
  }

  const response = await fetch(`${API_BASE_URL}/landing-page`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(content),
  });

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.title || "Failed to update landing page content."
    );
  }

  return data;
}



export async function uploadHeroImage(image, token) {
  if (!token) {
    throw new Error("You must be logged in as an Admin.");
  }

  if (!image) {
    throw new Error("Please select an image first.");
  }

  const formData = new FormData();
  formData.append("image", image);

  const response = await fetch(
    `${API_BASE_URL}/landing-page/upload-hero-image`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("Server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.title || "Image upload failed."
    );
  }

  if (!data.imageUrl) {
    throw new Error("Server did not return an image URL.");
  }

  return data;
}
