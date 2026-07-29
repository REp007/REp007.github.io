export const site = {
  name: "El-Amrani Youssef",
  email: "iam.elamraniyoussef@gmail.com",
  github: "https://github.com/REp007",
  x: "https://x.com/Amr4nii",
  bsky: "https://bsky.app/profile/amr4ni.bsky.social",
  linkedin: "https://www.linkedin.com/in/el-amrani-youssef",
  cursor: "https://cursor.com/@amrani",
} as const;

/** When true, only `/` is live (coming soon / maintenance). */
export const maintenanceMode = true;

export type ActivePage = "home" | "about";
