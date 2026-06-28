import api from './api';

export const resumeService = {
  analyze: (file, jobDescription) => {
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);
    return api.post('/analysis', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((res) => res.data);
  },

  getAnalysis: (id) =>
    api.get(`/analysis/${id}`).then((res) => res.data),

  getHistory: (page = 1, limit = 10) =>
    api.get(`/analysis?page=${page}&limit=${limit}`),

  deleteAnalysis: (id) =>
    api.delete(`/analysis/${id}`),

  uploadResume: (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    return api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((res) => res.data);
  },

  getResumes: () =>
    api.get('/resume').then((res) => res.data),
};
