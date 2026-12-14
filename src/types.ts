export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  specs: string[];
  imageUrl: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  capacity: string;
  location: string;
  segment: 'Residential' | 'Commercial' | 'Industrial';
  description: string;
  imageUrl: string;
  createdAt: string;
}

export interface EnquiryItem {
  id: string;
  customerName: string;
  mobileNumber: string;
  city: string;
  propertyType: 'Residential' | 'Commercial';
  requiredCapacity: string;
  systemType: string;
  message: string;
  status: 'New' | 'Contacted' | 'Quoted' | 'Completed';
  createdAt: string;
}

export interface SiteDataResponse {
  logoUrl: string | null;
  products: ProductItem[];
  projects: ProjectItem[];
}

export interface QuotationPrefill {
  propertyType?: 'Residential' | 'Commercial';
  systemType?: string;
  note?: string;
}
