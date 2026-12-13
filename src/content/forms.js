import { spendLabel } from '../lib/pricing'

// Options for the forms. Edit labels freely; the `value` is what gets stored.

// Starter Kit form
export const businessStages = [
  { value: 'idea', label: 'I have an idea' },
  { value: 'under_1_year', label: 'Under one year in business' },
  { value: '1_to_3_years', label: 'One to three years in business' },
  { value: 'over_3_years', label: 'More than three years in business' },
]

// Mini-audit form
export const businessTypes = [
  { value: 'online_store', label: 'Online store' },
  { value: 'services_or_leadgen', label: 'Services or lead generation' },
  { value: 'starting_out', label: 'Starting out' },
]

// USD ranges with the KES equivalent from src/config/pricing.json.
export const adSpendRanges = [
  { value: 'none', label: 'Not running paid ads yet' },
  { value: 'under_500', label: spendLabel(null, 500) },
  { value: '500_2k', label: spendLabel(500, 2000) },
  { value: '2k_10k', label: spendLabel(2000, 10000) },
  { value: '10k_25k', label: spendLabel(10000, 25000) },
  { value: 'over_25k', label: spendLabel(25000, null) },
]
