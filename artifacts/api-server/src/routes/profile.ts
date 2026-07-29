import { Router } from "express";
import type { IRouter, Request, Response } from "express";
import { db, profilesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpdateProfileBody } from "@workspace/api-zod";
import { z } from "zod";

const router: IRouter = Router();

const PROFILE_ID = 1;

// Extend the generated schema with fields not yet in the OpenAPI spec
const FullUpdateProfileBody = UpdateProfileBody.extend({
  skills: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      category: z.string().min(1),
    })
  ),
  certifications: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      issuer: z.string().min(1),
      issueDate: z.string().min(1),
      expiryDate: z.string().optional(),
      credentialId: z.string().optional(),
    })
  ),
});

// Default profile data used when no row exists in the database yet
const defaultProfile = {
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

router.get("/profile", async (_req: Request, res: Response) => {
  try {
    const rows = await db
      .select()
      .from(profilesTable)
      .where(eq(profilesTable.id, PROFILE_ID))
      .limit(1);

    if (rows.length === 0) {
      // Seed the default profile on first read
      const [inserted] = await db
        .insert(profilesTable)
        .values({ id: PROFILE_ID, ...defaultProfile })
        .returning();
      res.json(toResponse(inserted));
    } else {
      res.json(toResponse(rows[0]));
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to load profile" });
  }
});

router.put("/profile", async (req: Request, res: Response) => {
  const parsed = FullUpdateProfileBody.safeParse(req.body);

  if (!parsed.success) {
    const message = parsed.error.errors
      .map((e) => `${e.path.join(".")}: ${e.message}`)
      .join("; ");
    res.status(400).json({ error: `Invalid profile data — ${message}` });
    return;
  }

  const body = parsed.data;

  try {
    const [updated] = await db
      .insert(profilesTable)
      .values({
        id: PROFILE_ID,
        socialLinks: body.socialLinks,
        education: body.education,
        workExperience: body.workExperience,
        skills: body.skills,
        certifications: body.certifications,
        profileComplete: body.profileComplete,
      })
      .onConflictDoUpdate({
        target: profilesTable.id,
        set: {
          socialLinks: body.socialLinks,
          education: body.education,
          workExperience: body.workExperience,
          skills: body.skills,
          certifications: body.certifications,
          profileComplete: body.profileComplete,
        },
      })
      .returning();

    res.json(toResponse(updated));
  } catch (err) {
    res.status(500).json({ error: "Failed to save profile" });
  }
});

function toResponse(row: typeof profilesTable.$inferSelect) {
  return {
    socialLinks: row.socialLinks,
    education: row.education,
    workExperience: row.workExperience,
    skills: row.skills,
    certifications: row.certifications,
    profileComplete: row.profileComplete,
  };
}

export default router;
