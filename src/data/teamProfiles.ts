export interface TeamProfile {
  id: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
  socialProfiles?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
}

// MoneyCal is run by its founder-editor. Do not add invented team members:
// a fake editorial team is a trust (E-E-A-T) risk for a finance site.
export const teamProfiles: TeamProfile[] = [
  {
    id: 'harsh-raj',
    name: 'Harsh Raj',
    role: 'Founder & Editor',
    bio: 'Harsh Raj is the founder and editor of MoneyCal and a software engineer (B.Tech, LNCT Bhopal). He builds MoneyCal calculators and checks scheme, tax and rate figures against official sources.',
    socialProfiles: {
      linkedin: 'https://www.linkedin.com/in/harshitpatel9'
    }
  },
];
