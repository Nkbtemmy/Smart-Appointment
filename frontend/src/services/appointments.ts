import { apiService } from './api';
import type { Appointment, CreateAppointmentRequest, ApiResponse } from '@/types/api';

class AppointmentService {
  async getAppointments(): Promise<Appointment[]> {
    const response = await apiService.get<ApiResponse<Appointment[]>>('/appointments');
    return response.success && response.data ? response.data : [];
  }

  async getAppointmentById(id: string): Promise<Appointment | null> {
    try {
      const response = await apiService.get<ApiResponse<Appointment>>(`/appointments/${id}`);
      return response.success && response.data ? response.data : null;
    } catch (error) {
      console.error('Get appointment error:', error);
      return null;
    }
  }

  async createAppointment(appointmentData: CreateAppointmentRequest): Promise<Appointment> {
    const response = await apiService.post<ApiResponse<Appointment>>('/appointments', appointmentData);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to create appointment');
  }

  async updateAppointment(id: string, appointmentData: Partial<CreateAppointmentRequest>): Promise<Appointment> {
    const response = await apiService.put<ApiResponse<Appointment>>(`/appointments/${id}`, appointmentData);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to update appointment');
  }

  async updateAppointmentStatus(id: string, status: Appointment['status']): Promise<Appointment> {
    const response = await apiService.put<ApiResponse<Appointment>>(`/appointments/${id}/status`, { status });
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to update appointment status');
  }

  async deleteAppointment(id: string): Promise<void> {
    const response = await apiService.delete<ApiResponse>(`/appointments/${id}`);
    
    if (!response.success) {
      throw new Error(response.message || 'Failed to delete appointment');
    }
  }

  async getAppointmentStats(): Promise<{
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    completed: number;
  }> {
    try {
      const response = await apiService.get<ApiResponse<any>>('/appointments/stats');
      return response.success && response.data ? response.data : {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        completed: 0
      };
    } catch (error) {
      console.error('Get appointment stats error:', error);
      return {
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        completed: 0
      };
    }
  }
}

export const appointmentService = new AppointmentService();