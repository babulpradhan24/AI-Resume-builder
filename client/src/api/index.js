const baseEnvUrl = import.meta.env.VITE_API_URL;
const API_URL = baseEnvUrl 
    ? (baseEnvUrl.endsWith('/api') ? baseEnvUrl : `${baseEnvUrl}/api`)
    : (import.meta.env.DEV ? 'http://localhost:5000/api' : 'https://cvora-backend.onrender.com/api');

const getAuthHeaders = () => {
    const user = JSON.parse(localStorage.getItem('arb_current_user') || '{}');
    return {
        'Content-Type': 'application/json',
        'X-User-Id': user.email || 'anonymous'
    };
};

export const fetchResumes = async () => {
    const response = await fetch(`${API_URL}/resumes`, {
        headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch resumes');
    return response.json();
};

export const fetchResumeById = async (id) => {
    const response = await fetch(`${API_URL}/resumes/${id}`, {
        headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch resume');
    return response.json();
};

export const createResume = async (data) => {
    const response = await fetch(`${API_URL}/resumes`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create resume');
    return response.json();
};

export const updateResume = async (id, data) => {
    const response = await fetch(`${API_URL}/resumes/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update resume');
    return response.json();
};

export const deleteResume = async (id) => {
    const response = await fetch(`${API_URL}/resumes/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete resume');
    return response.json();
};

export const analyzeResume = async (formData) => {
    const user = JSON.parse(localStorage.getItem('arb_current_user') || '{}');
    const response = await fetch(`${API_URL}/analyzer/analyze`, {
        method: 'POST',
        headers: {
            'X-User-Id': user.email || 'anonymous'
        },
        body: formData
    });
    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to analyze resume');
    }
    return response.json();
};

export const enhanceText = async (data) => {
    const response = await fetch(`${API_URL}/resumes/enhance`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to enhance text');
    return response.json();
};
