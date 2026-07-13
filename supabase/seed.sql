insert into public.users (
  id,
  auth_user_id,
  email,
  username,
  full_name,
  role,
  bio,
  headline,
  location,
  avatar_url,
  resume_url,
  website_url,
  theme,
  stack,
  availability
) values (
  '11111111-1111-1111-1111-111111111111',
  null,
  'john@devloom.app',
  'johndoe',
  'John Doe',
  'Full-stack Developer',
  'I design and ship developer tools, AI workflows, and productized web apps that feel fast, useful, and polished.',
  'Building SaaS products with React, Node.js, and Supabase.',
  'San Francisco, CA',
  '',
  '/resume/devloom-johndoe.pdf',
  'https://johndoe.dev',
  'terminal',
  array['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase'],
  'Open to freelance and full-time roles'
);

insert into public.links (user_id, title, url, icon, position, clicks) values
  ('11111111-1111-1111-1111-111111111111', 'GitHub', 'https://github.com/johndoe', 'GitHub', 0, 140),
  ('11111111-1111-1111-1111-111111111111', 'Portfolio', 'https://johndoe.dev', 'Briefcase', 1, 220),
  ('11111111-1111-1111-1111-111111111111', 'Resume', '/resume/devloom-johndoe.pdf', 'FileText', 2, 80),
  ('11111111-1111-1111-1111-111111111111', 'Contact', 'mailto:john@devloom.app', 'Mail', 3, 46);

insert into public.projects (user_id, name, description, image_url, github_url, demo_url, technologies, stars, position) values
  ('11111111-1111-1111-1111-111111111111', 'AI Resume Builder', 'Generate resumes with AI and export polished, role-specific PDFs.', '', 'https://github.com/johndoe/ai-resume-builder', 'https://ai-resume.devloom.app', array['Next.js', 'OpenAI', 'Supabase'], 120, 0),
  ('11111111-1111-1111-1111-111111111111', 'Expense Tracker', 'A clean budgeting dashboard with mobile-first transaction capture.', '', 'https://github.com/johndoe/expense-tracker', 'https://expenses.devloom.app', array['React', 'Supabase', 'Tailwind'], 48, 1);

insert into public.analytics (user_id, event, referrer, visitor_country) values
  ('11111111-1111-1111-1111-111111111111', 'view', 'direct', 'US'),
  ('11111111-1111-1111-1111-111111111111', 'click', 'github', 'US'),
  ('11111111-1111-1111-1111-111111111111', 'click', 'linkedin', 'PH');

