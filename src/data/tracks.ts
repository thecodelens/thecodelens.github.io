import episodes from './episodes.json';

export type OutlineItem = { slug: string; title: string; day?: number };
export type Track = {
  id: string;
  title: string;
  short: string;
  category: 'Cloud' | 'Programming' | 'Web' | 'Data' | 'Tools';
  description: string;
  level: string;
  color: string;
  icon: string;
  keywords: string[];
  outline: OutlineItem[];
};

const s = (t: string) =>
  t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (titles: string[]): OutlineItem[] => titles.map((t) => ({ slug: s(t), title: t }));
const fromEpisodes = (track: string): OutlineItem[] =>
  episodes.filter((e) => e.track === track).map((e) => ({ slug: e.slug, title: e.title, day: e.day }));

export const tracks: Track[] = [
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    short: 'Cloud',
    category: 'Cloud',
    level: 'Beginner → Intermediate',
    color: '#FFB020',
    icon: '☁️',
    description:
      'Learn cloud computing from zero: data centres, virtualization, networking, storage, databases, security, containers, Kubernetes, serverless, DevOps and cost. Vendor-neutral, visual and hands-on.',
    keywords: ['cloud computing', 'cloud computing tutorial', 'what is cloud computing', 'cloud for beginners'],
    outline: fromEpisodes('cloud-computing'),
  },
  {
    id: 'aws',
    title: 'Amazon Web Services (AWS)',
    short: 'AWS',
    category: 'Cloud',
    level: 'Beginner → Associate',
    color: '#FF9900',
    icon: '🟠',
    description:
      'A complete AWS course: IAM, EC2, S3, VPC, RDS, DynamoDB, Lambda, ECS, CloudFormation, CDK, Terraform and monitoring, aligned with Cloud Practitioner and Solutions Architect Associate.',
    keywords: ['aws tutorial', 'learn aws', 'aws for beginners', 'aws cloud practitioner'],
    outline: fromEpisodes('aws'),
  },
  {
    id: 'azure',
    title: 'Microsoft Azure',
    short: 'Azure',
    category: 'Cloud',
    level: 'Beginner → Associate',
    color: '#38BDF8',
    icon: '🔵',
    description:
      'A complete Azure course: Entra ID, RBAC, virtual machines, storage, networking, SQL, Cosmos DB, containers, AKS, Functions, Bicep and monitoring, aligned with AZ-900, AZ-104 and AZ-204.',
    keywords: ['azure tutorial', 'learn azure', 'azure for beginners', 'az-900'],
    outline: fromEpisodes('azure'),
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud (GCP)',
    short: 'Google Cloud',
    category: 'Cloud',
    level: 'Beginner → Associate',
    color: '#34D399',
    icon: '🟢',
    description:
      'A complete Google Cloud course: projects, IAM, Compute Engine, Cloud Storage, VPC, Cloud SQL, BigQuery, Cloud Run, GKE, Pub/Sub and Terraform, aligned with Cloud Digital Leader and Associate Cloud Engineer.',
    keywords: ['google cloud tutorial', 'gcp tutorial', 'learn google cloud', 'associate cloud engineer'],
    outline: fromEpisodes('google-cloud'),
  },
  {
    id: 'python',
    title: 'Python',
    short: 'Python',
    category: 'Programming',
    level: 'Beginner → Advanced',
    color: '#FFD43B',
    icon: '🐍',
    description:
      'Learn Python step by step with runnable examples in your browser: variables, data types, conditions, loops, functions, collections, files, errors, OOP and more.',
    keywords: ['python tutorial', 'learn python', 'python for beginners', 'python examples'],
    outline: list([
      'Python Introduction', 'Python Syntax', 'Python Variables', 'Python Data Types', 'Python Numbers',
      'Python Strings', 'Python Booleans', 'Python Operators', 'Python Lists', 'Python Tuples', 'Python Sets',
      'Python Dictionaries', 'Python If Else', 'Python While Loops', 'Python For Loops', 'Python Functions',
      'Python Lambda', 'Python Scope', 'Python Modules', 'Python Dates', 'Python JSON', 'Python Try Except',
      'Python File Handling', 'Python Classes and Objects', 'Python Inheritance', 'Python Iterators',
      'Python Generators', 'Python Decorators', 'Python Virtual Environments', 'Python Type Hints',
    ]),
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    short: 'JavaScript',
    category: 'Programming',
    level: 'Beginner → Advanced',
    color: '#F7DF1E',
    icon: '🟨',
    description:
      'Learn modern JavaScript with live examples: variables, types, functions, arrays, objects, the DOM, events, async/await, fetch, modules and more.',
    keywords: ['javascript tutorial', 'learn javascript', 'javascript for beginners', 'js examples'],
    outline: list([
      'JavaScript Introduction', 'JavaScript Where To', 'JavaScript Output', 'JavaScript Variables',
      'JavaScript Data Types', 'JavaScript Operators', 'JavaScript Strings', 'JavaScript Numbers',
      'JavaScript Conditions', 'JavaScript Loops', 'JavaScript Functions', 'JavaScript Arrays',
      'JavaScript Array Methods', 'JavaScript Objects', 'JavaScript Classes', 'JavaScript DOM',
      'JavaScript Events', 'JavaScript JSON', 'JavaScript Promises', 'JavaScript Async Await',
      'JavaScript Fetch API', 'JavaScript Modules', 'JavaScript Error Handling', 'JavaScript Local Storage',
    ]),
  },
  {
    id: 'html',
    title: 'HTML',
    short: 'HTML',
    category: 'Web',
    level: 'Beginner',
    color: '#F97316',
    icon: '🧱',
    description:
      'Learn HTML, the structure of every web page, with a live editor: elements, headings, links, images, lists, tables, forms, semantic HTML and accessibility.',
    keywords: ['html tutorial', 'learn html', 'html for beginners', 'html examples'],
    outline: list([
      'HTML Introduction', 'HTML Elements', 'HTML Attributes', 'HTML Headings and Paragraphs', 'HTML Text Formatting',
      'HTML Links', 'HTML Images', 'HTML Lists', 'HTML Tables', 'HTML Forms', 'HTML Input Types',
      'HTML Semantic Elements', 'HTML Media', 'HTML Accessibility', 'HTML Head and Meta Tags',
    ]),
  },
  {
    id: 'css',
    title: 'CSS',
    short: 'CSS',
    category: 'Web',
    level: 'Beginner → Intermediate',
    color: '#60A5FA',
    icon: '🎨',
    description:
      'Learn CSS with a live editor: selectors, colors, the box model, typography, Flexbox, Grid, responsive design, transitions, animations and custom properties.',
    keywords: ['css tutorial', 'learn css', 'css flexbox', 'css grid'],
    outline: list([
      'CSS Introduction', 'CSS Selectors', 'CSS Colors', 'CSS Box Model', 'CSS Units', 'CSS Typography',
      'CSS Backgrounds', 'CSS Display and Position', 'CSS Flexbox', 'CSS Grid', 'CSS Responsive Design',
      'CSS Custom Properties', 'CSS Transitions', 'CSS Animations', 'CSS Pseudo Classes',
    ]),
  },
  {
    id: 'sql',
    title: 'SQL',
    short: 'SQL',
    category: 'Data',
    level: 'Beginner → Intermediate',
    color: '#A78BFA',
    icon: '🗄️',
    description:
      'Learn SQL by running real queries in your browser: SELECT, WHERE, ORDER BY, aggregates, GROUP BY, JOINs, subqueries, INSERT, UPDATE, DELETE and table design.',
    keywords: ['sql tutorial', 'learn sql', 'sql for beginners', 'sql examples'],
    outline: list([
      'SQL Introduction', 'SQL SELECT', 'SQL WHERE', 'SQL ORDER BY', 'SQL Aggregate Functions', 'SQL GROUP BY and HAVING',
      'SQL JOINs', 'SQL Subqueries', 'SQL INSERT', 'SQL UPDATE and DELETE', 'SQL CREATE TABLE', 'SQL Constraints',
      'SQL Indexes', 'SQL Views', 'SQL Transactions',
    ]),
  },
  {
    id: 'git',
    title: 'Git & GitHub',
    short: 'Git',
    category: 'Tools',
    level: 'Beginner',
    color: '#F05033',
    icon: '🌿',
    description:
      'Learn Git and GitHub: commits, branches, merging, remotes, pull requests, resolving conflicts and a clean everyday workflow.',
    keywords: ['git tutorial', 'learn git', 'github tutorial', 'git commands'],
    outline: list([
      'Git Introduction', 'Git Install and Configure', 'Git Commit', 'Git Branches', 'Git Merge',
      'Git Remote and GitHub', 'Git Pull Requests', 'Git Merge Conflicts', 'Git Undo Changes', 'Git Ignore',
    ]),
  },
  {
    id: 'linux',
    title: 'Linux',
    short: 'Linux',
    category: 'Tools',
    level: 'Beginner',
    color: '#FCD34D',
    icon: '🐧',
    description:
      'Learn the Linux command line used on every cloud server: files, directories, permissions, processes, packages, networking, SSH and shell scripts.',
    keywords: ['linux tutorial', 'linux commands', 'learn linux', 'bash tutorial'],
    outline: list([
      'Linux Introduction', 'Linux Files and Directories', 'Linux File Permissions', 'Linux Viewing and Editing Files',
      'Linux Processes', 'Linux Package Managers', 'Linux Networking Commands', 'Linux SSH', 'Linux Shell Scripts',
      'Linux Cron Jobs',
    ]),
  },
  {
    id: 'docker',
    title: 'Docker',
    short: 'Docker',
    category: 'Tools',
    level: 'Beginner → Intermediate',
    color: '#2496ED',
    icon: '🐳',
    description:
      'Learn Docker: images, containers, Dockerfiles, volumes, networks, Docker Compose and registries, with real commands and output.',
    keywords: ['docker tutorial', 'learn docker', 'docker for beginners', 'dockerfile'],
    outline: list([
      'Docker Introduction', 'Docker Install', 'Docker Containers', 'Docker Images', 'Dockerfile',
      'Docker Volumes', 'Docker Networks', 'Docker Compose', 'Docker Registries', 'Docker Best Practices',
    ]),
  },
];

export const trackById = Object.fromEntries(tracks.map((t) => [t.id, t]));
export const categories = ['Cloud', 'Programming', 'Web', 'Data', 'Tools'] as const;
export { episodes };
