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
    !Array.isArray(body.workExperience)
  ) {
    res.status(400).json({ error: "Invalid profile payload" });
    return;
  }

  profileStore = {
    socialLinks: body.socialLinks,
    education: body.education,
    workExperience: body.workExperience,
    profileComplete: body.profileComplete ?? true,
  };

  res.json(profileStore);
});

export default router;
