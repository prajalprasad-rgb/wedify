import {
  BarChart3,
  BookOpen,
  Clapperboard,
  Download,
  FileQuestion,
  GalleryHorizontalEnd,
  Home,
  ImageUp,
  Music,
  Settings,
  Share2,
  Star,
  Trash2,
  UploadCloud,
  Users,
} from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { blogPosts, demos, eventCategories, faqs, gallery, testimonials } from "@/lib/data";

const modules = [
  { title: "Homepage Management", icon: Home, detail: "Hero copy, stats, about content, CTAs" },
  { title: "Hero Video Upload", icon: UploadCloud, detail: "Replace the full-screen wedding hero video" },
  { title: "Music Upload", icon: Music, detail: "Manage floating background music" },
  { title: "Demo Management", icon: GalleryHorizontalEnd, detail: "Unlimited demo slots and featured flags" },
  { title: "Gallery Management", icon: ImageUp, detail: "Screenshots, mockups, images, and videos" },
  { title: "Video Reel Management", icon: Clapperboard, detail: "Instagram-style event reels" },
  { title: "Testimonial Management", icon: Star, detail: "Add, edit, delete, and feature reviews" },
  { title: "FAQ Management", icon: FileQuestion, detail: "Manual FAQs plus AI suggestions" },
  { title: "Blog Management", icon: BookOpen, detail: "Drafts, publishing, tags, SEO and AI drafts" },
  { title: "Contact Leads", icon: Users, detail: "Search, delete, and export CSV" },
  { title: "Social Links", icon: Share2, detail: "Instagram, WhatsApp, and future channels" },
  { title: "Site Settings", icon: Settings, detail: "Brand, domain, SEO defaults, media paths" },
];

const sampleLeads = [
  { name: "Aparna Menon", event: "Wedding Website", phone: "6235088556", date: "2026-09-12" },
  { name: "Rohan Jacob", event: "Engagement Website", phone: "6235088556", date: "2026-10-04" },
  { name: "Nisha & Adil", event: "Reception Website", phone: "6235088556", date: "2026-11-21" },
];

export const metadata = {
  title: "Admin Dashboard",
};

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/10 bg-[#0b0b0b] p-6 lg:block">
        <BrandMark />
        <nav className="mt-10 grid gap-2">
          {modules.slice(0, 8).map((module) => (
            <a key={module.title} href={`#${module.title.toLowerCase().replaceAll(" ", "-")}`} className="rounded-lg px-3 py-2 text-sm text-white/64 hover:bg-white/[0.05] hover:text-[#E8C76A]">
              {module.title}
            </a>
          ))}
        </nav>
      </aside>
      <section className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#050505]/82 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37]">Wedify Admin</p>
              <h1 className="mt-1 text-2xl font-semibold">Luxury platform control room</h1>
            </div>
            <Link href="/" className="rounded-full border border-[#D4AF37]/35 px-4 py-2 text-sm text-[#E8C76A] hover:bg-[#D4AF37]/10">
              View Site
            </Link>
          </div>
        </header>

        <div className="mx-auto grid min-w-0 max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
          <section className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Categories" value={eventCategories.length} icon={BarChart3} />
            <Metric label="Demos" value={demos.length} icon={GalleryHorizontalEnd} />
            <Metric label="Gallery Assets" value={gallery.length} icon={ImageUp} />
            <Metric label="Published Blogs" value={blogPosts.length} icon={BookOpen} />
          </section>

          <section className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <article id={module.title.toLowerCase().replaceAll(" ", "-")} key={module.title} className="min-w-0 rounded-lg border border-white/10 bg-[#111111] p-5">
                  <Icon className="text-[#D4AF37]" size={22} />
                  <h2 className="mt-5 text-lg font-semibold">{module.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#BDBDBD]">{module.detail}</p>
                  <div className="mt-5 flex gap-2">
                    <button className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-black hover:bg-[#E8C76A]">Manage</button>
                    <button className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/70 hover:text-[#E8C76A]">Preview</button>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="grid min-w-0 gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <article className="min-w-0 rounded-lg border border-white/10 bg-[#111111] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">Lead Management</p>
                  <h2 className="mt-2 text-xl font-semibold">Recent enquiries</h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 hover:text-[#E8C76A]">
                  <Download size={16} />
                  Export CSV
                </button>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="text-white/45">
                    <tr className="border-b border-white/10">
                      <th className="py-3 font-medium">Name</th>
                      <th className="py-3 font-medium">Event</th>
                      <th className="py-3 font-medium">Phone</th>
                      <th className="py-3 font-medium">Date</th>
                      <th className="py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleLeads.map((lead) => (
                      <tr key={lead.name} className="border-b border-white/5">
                        <td className="py-4">{lead.name}</td>
                        <td className="py-4 text-white/70">{lead.event}</td>
                        <td className="py-4 text-white/70">{lead.phone}</td>
                        <td className="py-4 text-white/70">{lead.date}</td>
                        <td className="py-4">
                          <button aria-label={`Delete ${lead.name}`} className="text-white/45 hover:text-red-300">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="min-w-0 rounded-lg border border-white/10 bg-[#111111] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">AI Content</p>
              <h2 className="mt-2 text-xl font-semibold">Blog and FAQ assistants</h2>
              <div className="mt-5 grid gap-3">
                <AdminStat label="Blog drafts" value={`${blogPosts.length} seeded`} />
                <AdminStat label="FAQ questions" value={`${faqs.length} seeded`} />
                <AdminStat label="Testimonials" value={`${testimonials.length} seeded`} />
              </div>
              <div className="mt-5 rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] p-4 text-sm leading-6 text-[#E8C76A]">
                Connect an OpenAI-compatible server action or edge function to turn admin-entered titles into editable article drafts before publishing.
              </div>
            </article>
          </section>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value, icon: Icon }: { label: string; value: number; icon: typeof BarChart3 }) {
  return (
    <article className="min-w-0 rounded-lg border border-white/10 bg-[#111111] p-5">
      <Icon className="text-[#D4AF37]" size={21} />
      <p className="mt-5 text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-[#BDBDBD]">{label}</p>
    </article>
  );
}

function AdminStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm">
      <span className="text-white/62">{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
