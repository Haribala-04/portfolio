# Hari Bala A – Developer Portfolio

React + TypeScript + Vite + Tailwind CSS, Framer Motion and React Three Fiber.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run preview
```

## Update content (no redesign needed)
| Change | Edit |
|---|---|
| Name, title, about text, email, profile photo | `src/data/personal.ts` |
| Add / remove a project | `src/data/projects.ts` (screenshots go in `public/projects/`, set `image: '/projects/x.png'`) |
| Skills | `src/data/skills.ts` (`familiar` or `learning`) |
| Internships (add `duration`) | `src/data/experience.ts` |
| CGPA / academic highlights | `src/data/education.ts` |
| Certificates (image + verify link) | `src/data/certifications.ts` |
| Social links | `src/data/socialLinks.ts` |
| Resume | Replace `public/resume/Hari_Bala_Resume.pdf` (same file name) |

GitHub repositories are fetched live from the public GitHub API.

## Contact form (EmailJS)
1. Create a free account at emailjs.com, add an email service and a template using the variables `name`, `email`, `subject`, `message`.
2. Copy `.env.example` to `.env` and fill in the three `VITE_EMAILJS_*` values (these are public keys, safe in the browser).
3. On Vercel add the same three variables under Project → Settings → Environment Variables.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Framework preset: Vite (build `npm run build`, output `dist`). Add the EmailJS env vars, then Deploy.
