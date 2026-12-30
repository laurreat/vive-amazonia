export interface FoundationInfo {
  name: string;
  sigla: string;
  nit: string;
  tagline: string;
  city: string;
  department: string;
  founded: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  address: string;
  mission: string;
  vision: string;
  values: string[];
  principles: { title: string; description: string }[];
  purpose: string;
}

export interface StrategicLine {
  id: string;
  name: string;
  horizon: string;
  objective: string;
  goal: string;
  icon: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  category: string;
  status: string;
}

export interface PublicDocument {
  code: string;
  title: string;
  description: string;
  category: string;
  classification: "Público";
  href: string | null;
  availability: "available" | "pending-authorization";
}
