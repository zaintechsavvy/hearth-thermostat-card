export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface Hass {
  states: Record<string, HassEntity>;
  services: Record<string, Record<string, unknown>>;
  entities?: Record<string, { platform?: string }>;
  config: { unit_system: { temperature: string } };
  themes?: { darkMode?: boolean };
  user?: { is_admin?: boolean };
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS<T = unknown>(message: Record<string, unknown>): Promise<T>;
  callApi<T = unknown>(method: "GET" | "POST" | "PUT" | "DELETE", path: string, body?: Record<string, unknown>): Promise<T>;
}

export interface ServiceCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
}
