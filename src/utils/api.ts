import { Worker, Inquiry, Review } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

export const fetchWorkers = async (): Promise<Worker[]> => {
  const response = await fetch(`${API_BASE_URL}/workers`);
  if (!response.ok) throw new Error('Failed to fetch workers');
  return response.json();
};

export const fetchWorkerById = async (id: string): Promise<Worker> => {
  const response = await fetch(`${API_BASE_URL}/workers/${id}`);
  if (!response.ok) throw new Error('Failed to fetch worker');
  return response.json();
};

export const fetchInquiries = async (): Promise<Inquiry[]> => {
  const response = await fetch(`${API_BASE_URL}/inquiries`);
  if (!response.ok) throw new Error('Failed to fetch inquiries');
  return response.json();
};

export const fetchInquiriesByWorker = async (workerId: string): Promise<Inquiry[]> => {
  const response = await fetch(`${API_BASE_URL}/inquiries/worker/${workerId}`);
  if (!response.ok) throw new Error('Failed to fetch inquiries');
  return response.json();
};

export const createInquiry = async (inquiry: Inquiry): Promise<Inquiry> => {
  const response = await fetch(`${API_BASE_URL}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiry),
  });
  if (!response.ok) throw new Error('Failed to create inquiry');
  return response.json();
};

export const updateInquiryStatus = async (id: string, status: string): Promise<Inquiry> => {
  const response = await fetch(`${API_BASE_URL}/inquiries/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) throw new Error('Failed to update inquiry status');
  return response.json();
};

export const fetchReviews = async (): Promise<Review[]> => {
  const response = await fetch(`${API_BASE_URL}/reviews`);
  if (!response.ok) throw new Error('Failed to fetch reviews');
  return response.json();
};

export const createReview = async (review: Review): Promise<Review> => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
  if (!response.ok) throw new Error('Failed to create review');
  return response.json();
};
