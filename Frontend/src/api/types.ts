export type SystemRole = 'DONOR_USER' | 'CENTER_STAFF' | 'SYSTEM_ADMIN';

export interface User {
  id: string;
  email: string;
  role: SystemRole;
}