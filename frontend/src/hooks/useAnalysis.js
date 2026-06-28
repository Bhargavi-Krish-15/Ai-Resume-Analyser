import { useState } from 'react';
import { resumeService } from '../services/resumeService';

export function useAnalysis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function submitAnalysis(file, jobDescription) {
    setLoading(true);
    setError(null);
    try {
      const result = await resumeService.analyze(file, jobDescription);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || 'Analysis failed. Please try again.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function fetchAnalysis(id) {
    setLoading(true);
    setError(null);
    try {
      return await resumeService.getAnalysis(id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load analysis.');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, submitAnalysis, fetchAnalysis };
}
