import type { Platform } from "@/lib/projects";

export type Video = {
  sources: { url: string; type: string }[];
  poster: string;
};

export type Project = {
  titleKey: string;
  descriptionKey: string;
  image?: string;
  video?: Video;
  tags: string[];
  github?: string;
  preview?: string;
  // Project's own website, shown next to the store or demo link.
  site?: string;
  featured: boolean;
  platform: Platform;
};

export const projects: Project[] = [
  {
    titleKey: "projects.quickLofi.title",
    platform: "gnome",
    descriptionKey: "projects.quickLofi.description",
    video: {
      poster: "/posters/quick-lofi.webp",
      sources: [
        {
          url: "https://github.com/EuCaue/gnome-shell-extension-quick-lofi/assets/69485603/351f34da-023c-4b28-94d6-b49ca83aa34d",
          type: "webm",
        },
      ],
    },
    tags: ["JavaScript", "TypeScript", "OOP", "GNOME Shell", "CSS3", "ESBuild", "Git"],
    github: "https://github.com/EuCaue/quick-lofi",
    preview: "https://extensions.gnome.org/extension/6904/quick-lofi/",
    site: "https://quick-lofi.eucaue.online/",
    featured: true,
  },
  {
    titleKey: "projects.flexa.title",
    platform: "gnome",
    descriptionKey: "projects.flexa.description",
    video: {
      poster: "/posters/flexa.webp",
      sources: [
        {
          url: "/flexa.mp4",
          type: "mp4",
        },
      ],
    },
    tags: ["Python", "GTK4", "LibAdwaita", "Meson", "Flatpak", "RPM", "GNOME", "Open Source"],
    github: "https://github.com/EuCaue/flexa",
    featured: true,
  },
  {
    titleKey: "projects.cursors.title",
    platform: "gnome",
    descriptionKey: "projects.cursors.description",
    video: {
      poster: "/posters/cursors.webp",
      sources: [
        {
          url: "https://github.com/user-attachments/assets/446a98fc-dc72-4efa-b324-ba7053181952",
          type: "mp4",
        },
      ],
    },
    tags: [
      "Python",
      "GTK4",
      "LibAdwaita",
      "Meson",
      "Flatpak",
      "RPM",
      "DEB",
      "AppImage",
      "GNOME",
      "Open Source",
    ],
    github: "https://github.com/EuCaue/cursors",
    featured: true,
  },
  {
    titleKey: "projects.visualThinking.title",
    platform: "ai",
    descriptionKey: "projects.visualThinking.description",
    video: {
      poster: "/posters/visual-thinking.webp",
      sources: [
        {
          url: "/visual-thinking.mp4",
          type: "mp4",
        },
      ],
    },
    tags: ["Agent Skill", "Claude Code", "JavaScript", "Python", "D3.js", "SVG", "Open Source"],
    github: "https://github.com/EuCaue/visual-thinking",
    featured: true,
  },
  {
    titleKey: "projects.blog.title",
    platform: "web",
    descriptionKey: "projects.blog.description",
    image: "/blog.webp",
    tags: ["Astro", "TypeScript", "Tailwind CSS", "MDX", "GitHub Actions"],
    preview: "https://blog.eucaue.online/",
    featured: true,
  },
  {
    titleKey: "projects.scrolled.title",
    platform: "extension",
    descriptionKey: "projects.scrolled.description",
    video: {
      poster: "/posters/scrolled.webp",
      sources: [
        {
          url: "/scrolled.mp4",
          type: "mp4",
        },
      ],
    },
    tags: [
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "TypeScript",
      "Rollup",
      "Browser Extension",
      "Web Extension",
      "Firefox Add-on",
    ],
    github: "https://github.com/EuCaue/scrolled",
    preview: "https://addons.mozilla.org/en-US/firefox/addon/scrolled/",
    featured: true,
  },
  {
    titleKey: "projects.pixDonation.title",
    platform: "web",
    descriptionKey: "projects.pixDonation.description",
    video: {
      poster: "/posters/pix-donation.webp",
      sources: [
        {
          url: "/pix-donation.mp4",
          type: "mp4",
        },
      ],
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Kanban", "Git", "Github"],
    featured: true,
  },
  {
    titleKey: "projects.harbor.title",
    platform: "cli",
    descriptionKey: "projects.harbor.description",
    image: "/harbor.gif",
    tags: ["Rust", "CLI", "Daemon", "File Watcher", "Automation"],
    github: "https://github.com/EuCaue/harbor",
    featured: true,
  },
  {
    titleKey: "projects.feedPet.title",
    platform: "web",
    descriptionKey: "projects.feedPet.description",
    image: "/feed-pet.png",
    tags: [
      "TypeScript",
      "ReactJS",
      "Next.js",
      "TailwindCSS",
      "SupaBase",
      "PostgreSQL",
      "shadcn/ui",
    ],
    github: "https://github.com/EuCaue/feed-pet",
    featured: false,
  },
  {
    titleKey: "projects.cssCursorGallery.title",
    platform: "web",
    descriptionKey: "projects.cssCursorGallery.description",
    video: {
      poster: "/posters/css-cursor-gallery.webp",
      sources: [
        {
          url: "https://github.com/user-attachments/assets/9407b33c-5f1b-4e89-92ca-332cd34565d6",
          type: "mp4",
        },
      ],
    },
    tags: ["HTML5", "CSS3", "JavaScript", "GitHub", "GitHub Pages", "Glassmorphism"],
    github: "https://github.com/EuCaue/css-cursor-gallery",
    preview: "https://eucaue.github.io/css-cursor-gallery/",
    featured: false,
  },
  {
    titleKey: "projects.redditAutoTheme.title",
    platform: "extension",
    descriptionKey: "projects.redditAutoTheme.description",
    video: {
      poster: "/posters/reddit-auto-theme.webp",
      sources: [{ type: "mp4", url: "/reddit-auto-theme.mp4" }],
    },
    tags: [
      "JavaScript",
      "Browser Extension",
      "Web Extension",
      "Firefox Add-on",
      "Dark Mode",
      "Light Mode",
      "Theme Sync",
      "DOM",
      "Web API",
      "Open Source",
    ],
    github: "https://github.com/EuCaue/reddit-auto-theme/",
    preview:
      "https://addons.mozilla.org/en-US/firefox/addon/reddit-auto-theme/?utm_content=addons-manager-reviews-link&utm_medium=firefox-browser&utm_source=firefox-browser",
    featured: false,
  },
  {
    titleKey: "projects.urlShort.title",
    platform: "web",
    descriptionKey: "projects.urlShort.description",
    image: "https://github.com/EuCaue/url-short/blob/master/app.png?raw=true",
    tags: ["TypeScript", "React", "Next.js", "TailwindCSS", "Git"],
    github: "https://github.com/EuCaue/url-short",
    preview: "https://url-short-omega.vercel.app/",
    featured: false,
  },
  {
    titleKey: "projects.snapTheWeb.title",
    platform: "web",
    descriptionKey: "projects.snapTheWeb.description",
    image: "https://github.com/EuCaue/snap-the-web/blob/master/preview.png?raw=true",
    tags: ["Angular", "PrimeNG", "TypeScript", "HTML5", "CSS3", "REST API"],
    github: "https://github.com/EuCaue/snap-the-web",
    preview: "https://snap-the-web.vercel.app/",
    featured: false,
  },
  {
    titleKey: "projects.getCat.title",
    platform: "web",
    descriptionKey: "projects.getCat.description",
    image: "/get-cat.png",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
    github: "https://github.com/EuCaue/get-cat",
    preview: "https://get-cat.vercel.app/",
    featured: false,
  },
  {
    titleKey: "projects.nautilusCopy.title",
    platform: "gnome",
    descriptionKey: "projects.nautilusCopy.description",
    image: "/nautilus-extension-copy-file-contents.png",
    tags: ["Python", "Nautilus API", "Make"],
    github: "https://github.com/EuCaue/nautilus-extension-copy-file-contents",
    featured: false,
  },
  {
    titleKey: "projects.decomp.title",
    platform: "cli",
    descriptionKey: "projects.decomp.description",
    tags: ["Node.js", "TypeScript", "Jest", "CLI"],
    github: "https://github.com/EuCaue/decomp",
    featured: false,
  },
];
