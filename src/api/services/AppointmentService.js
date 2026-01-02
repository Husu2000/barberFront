import ApiClient from '../base.js';

/**
 * Appointment Service
 * Handles appointment-related endpoints matching Swagger exactly
 */
class AppointmentService {
  constructor(apiClient) {
    this.api = apiClient;
  }

  /**
   * Get all appointments
   * @param {Object} params - Query parameters (GetAllAppointmentsQueryRequest)
   * @param {number} params.Page - Page number
   * @param {number} params.Size - Page size
   * @returns {Promise} - List of appointments
   */
  async getAllAppointments(params = {}) {
    return this.api.get('/api/Appointment/GetAllAppointments', params);
  }

  /**
   * Get appointment by ID
   * @param {string} id - Appointment UUID (Guid)
   * @returns {Promise} - Appointment data
   */
  async getByAppointmentId(id) {
    return this.api.get('/api/Appointment/GetByAppointmentId', { id });
  }

  /**
   * Get appointments by barber email
   * @param {Object} params - Query parameters (GetByBarberEmailQueryRequest)
   * @param {string} params.BarberEmail - Barber email (case-sensitive: capital B)
   * @param {number} params.Page - Page number (optional)
   * @param {number} params.Size - Page size (optional)
   * @returns {Promise} - List of appointments
   */
  async getByBarberEmail(params) {
    if (!params || !params.BarberEmail) {
      throw new Error('BarberEmail is required');
    }
    return this.api.get('/api/Appointment/GetByBarberEmail', params);
  }

  /**
   * Get appointments by customer email
   * @param {Object} params - Query parameters (GetByCustomerEmailQueryRequest)
   * @param {string} params.email - Customer email (lowercase)
   * @returns {Promise} - List of appointments
   */
  async getByCustomerEmail(params) {
    if (!params || !params.email) {
      throw new Error('email is required');
    }
    return this.api.get('/api/Appointment/GetByCustomerEmail', params);
  }

  /**
   * Add new appointment
   * @param {Object} payload - AddAppointmentCommandRequest (case-sensitive field names)
   * @param {string} payload.barberEmail - Barber email (nullable)
   * @param {string} payload.customerEmail - Customer email (nullable)
   * @param {string} payload.serviceName - Service name (nullable)
   * @param {string} payload.appointmentDate - Appointment date in ISO 8601 format (required)
   * @returns {Promise} - Created appointment response
   */
  async addAppointment(payload) {
    if (!payload) {
      throw new Error('Appointment payload is required');
    }
    
    // Validate appointmentDate is provided
    if (!payload.appointmentDate) {
      throw new Error('Appointment date is required and must be in ISO 8601 format');
    }
    
    // Ensure field names match Swagger exactly (case-sensitive)
    const requestBody = {
      barberEmail: payload.barberEmail || null,
      customerEmail: payload.customerEmail || null,
      serviceName: payload.serviceName || null,
      appointmentDate: payload.appointmentDate // Required - ISO 8601 format
    };
    
    return this.api.post('/api/Appointment/AddAppointment', requestBody);
  }

  /**
   * Delete appointment
   * @param {Object} payload - DeleteAppointmentCommandRequest (case-sensitive field names)
   * @param {string} payload.appointmentId - Appointment UUID
   * @returns {Promise} - Deletion result
   */
  async deleteAppointment(payload) {
    if (!payload || !payload.appointmentId) {
      throw new Error('appointmentId is required in payload');
    }
    // DELETE with body - ensure field name matches Swagger exactly
    const requestBody = {
      appointmentId: payload.appointmentId
    };
    return this.api.delete('/api/Appointment/DeleteAppointment', requestBody);
  }

  /**
   * Take appointment (accept/confirm appointment)
   * @param {string} appointmentId - Appointment UUID
   * @returns {Promise} - Updated appointment response
   */
  async takeAppointment(appointmentId) {
    if (!appointmentId) {
      throw new Error('appointmentId is required');
    }
    const requestBody = {
      appointmentId: appointmentId
    };
    return this.api.post('/api/Appointment/TakeAppointment', requestBody);
  }

  /**
   * Decline appointment (reject/cancel appointment)
   * @param {string} appointmentId - Appointment UUID
   * @returns {Promise} - Updated appointment response
   */
  async declineAppointment(appointmentId) {
    if (!appointmentId) {
      throw new Error('appointmentId is required');
    }
    const requestBody = {
      appointmentId: appointmentId
    };
    return this.api.post('/api/Appointment/DeclineAppointment', requestBody);
  }
}

export default AppointmentService;
