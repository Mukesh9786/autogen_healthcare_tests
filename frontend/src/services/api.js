import axios from 'axios';

const API_URL = '/api';

export const generateTestCases = async (file, regulations) => {
    const formData = new FormData();
    formData.append('file', file);
    regulations.forEach(reg => formData.append('regulations', reg));

    const response = await axios.post(`${API_URL}/generate-test-cases`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};