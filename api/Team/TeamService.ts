import { BaseService } from "../BaseService"; 

export type Customer = {
  id: number;
  name: string;
  email: string;
};

export class TeamService extends BaseService {
  async getCustomers() {
    const response = await this.request<any>('/customers', 'GET');
    return response.data as Customer[];
  }

  async createTeam(teamData: object) {
    return this.request('/customers', 'POST', teamData);
  }
}
