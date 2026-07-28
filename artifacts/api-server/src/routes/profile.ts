import { Router } from "express";
import type { IRouter, Request, Response } from "express";

const router: IRouter = Router();

// In-memory profile store
let profileStore = {
  socialLinks: [
    {
      platform: "linkedin" as const,
      url: "https://www.linkedin.com/in/antoine-rebeiz",
    },
    {
      platform: "github" as const,
      url: "https://github.com/rebeizantoine",
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "CNAM",
      degree: "Master's",
      field: "Civil Engineering in Civil Engineering",
      gpa: "3.3",
      startDate: "2018-01",
      endDate: "2025-01",
    },
    {
      id: "edu-2",
      institution: "AUF | Simplon.co",
      degree: "Full Stack Web Development",
      field: "Full Stack Web Development in Full Stack Web Development",
      startDate: "2023-01",
      endDate: "2024-01",
    },
  ],
  workExperience: [
    {
      id: "work-1",
      company: "Nexus IT Solutions",
      title: "Full-Stack Web Developer",
      description:
        "Built and maintained MERN stack applications, improving performance, scalability, and UI/UX consistency",
      startDate: "2024-08",
      endDate: "2025-02",
    },
    {
      id: "work-2",
      company: "TechVision Labs",
      title: "Frontend Developer",
      description:
        "Developed responsive React applications with TypeScript, improving load times by 40%",
      startDate: "2022-03",
      endDate: "2024-07",
    },
  ],
  skills: [
    { id: "skill-1", name: "React", category: "Frontend" },
    { id: "skill-2", name: "TypeScript", category: "Frontend" },
    { id: "skill-3", name: "Tailwind CSS", category: "Frontend" },
    { id: "skill-4", name: "Next.js", category: "Frontend" },
    { id: "skill-5", name: "Node.js", category: "Backend" },
    { id: "skill-6", name: "Express", category: "Backend" },
    { id: "skill-7", name: "PostgreSQL", category: "Backend" },
    { id: "skill-8", name: "MongoDB", category: "Backend" },
    { id: "skill-9", name: "Git", category: "Tools" },
    { id: "skill-10", name: "Docker", category: "Tools" },
    { id: "skill-11", name: "Figma", category: "Tools" },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
      issueDate: "2024-03",
      expiryDate: "2027-03",
      credentialId: "AWS-CDA-2024-0312",
    },
    {
      id: "cert-2",
      name: "Professional Scrum Master I",
      issuer: "Scrum.org",
      issueDate: "2023-09",
      credentialId: "PSM-I-2309-AR",
    },
    {
      id: "cert-3",
      name: "Meta Front-End Developer",
      issuer: "Meta / Coursera",
      issueDate: "2023-04",
    },
  ],
  profileComplete: true,
};

router.get("/profile", (_req: Request, res: Response) => {
  res.json(profileStore);
});

router.put("/profile", (req: Request, res: Response) => {
  const body = req.body;

  if (
    !body ||
    !Array.isArray(body.socialLinks) ||
    !Array.isArray(body.education) ||
    !Array.isArray(body.workExperience) ||
    !Array.isArray(body.skills) ||
    !Array.isArray(body.certifications)
  ) {
    res.status(400).json({ error: "Invalid profile payload" });
    return;
  }

  profileStore = {
    socialLinks: body.socialLinks,
    education: body.education,
    workExperience: body.workExperience,
    skills: body.skills,
    certifications: body.certifications,
    profileComplete: body.profileComplete ?? true,
  };

  res.json(profileStore);
});

export default router;
