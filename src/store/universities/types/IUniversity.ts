export interface IUniversity {
  id: string
  name: string
  address: string
  state: string
  latitude: number
  longitude: number
  city: string
  description: string
  locations?: string
  program_distinctives?: string
  degree_programs?: string
  admission_date_fall: number
  admission_date_spring: number
  admission_date_summer: number
  NCLEX_pass_rate?: string
  contact_information?: string
  cost?: string
  curriculum_plans?: string
  admission_requirements?: string
  extra_curricular_activities?: string
  institution_type?: string
}
