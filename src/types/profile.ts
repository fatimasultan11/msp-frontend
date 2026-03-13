export interface PilgrimProfile {
  fullName: string;
  nationality: string;
  dateOfBirth: string;
  passportNumber: string;
  passportExpiry: string;
  countryOfResidence: string;
  preferredLanguage: "en" | "ar";
  pilgrimType: "hajj" | "umrah" | "both";
  email: string;
  phone: string;
}

export interface NotificationPreference {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}
