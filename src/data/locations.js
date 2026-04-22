/** Cascading geography sample data (production apps would load from API). */
export const countries = [
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "DE", label: "Germany" },
];

const stateList = {
  IN: [
    { value: "KA", label: "Karnataka" },
    { value: "MH", label: "Maharashtra" },
    { value: "TN", label: "Tamil Nadu" },
    { value: "DL", label: "Delhi" },
  ],
  US: [
    { value: "CA", label: "California" },
    { value: "NY", label: "New York" },
    { value: "TX", label: "Texas" },
  ],
  GB: [
    { value: "ENG", label: "England" },
    { value: "SCT", label: "Scotland" },
  ],
  DE: [
    { value: "BY", label: "Bavaria" },
    { value: "BE", label: "Berlin" },
  ],
};

const cityList = {
  "IN-KA": ["Bengaluru", "Mysuru", "Mangaluru"],
  "IN-MH": ["Mumbai", "Pune", "Nagpur"],
  "IN-TN": ["Chennai", "Coimbatore", "Madurai"],
  "IN-DL": ["New Delhi", "North Delhi", "South Delhi"],
  "US-CA": ["San Francisco", "Los Angeles", "San Diego"],
  "US-NY": ["New York City", "Buffalo", "Rochester"],
  "US-TX": ["Houston", "Austin", "Dallas"],
  "GB-ENG": ["London", "Manchester", "Birmingham"],
  "GB-SCT": ["Edinburgh", "Glasgow", "Aberdeen"],
  "DE-BY": ["Munich", "Nuremberg", "Augsburg"],
  "DE-BE": ["Berlin Mitte", "Charlottenburg", "Kreuzberg"],
};

export function getStatesForCountry(countryCode) {
  return stateList[countryCode] ?? [];
}

export function getCitiesForState(countryCode, stateCode) {
  if (!countryCode || !stateCode) return [];
  const key = `${countryCode}-${stateCode}`;
  return cityList[key] ?? [];
}
