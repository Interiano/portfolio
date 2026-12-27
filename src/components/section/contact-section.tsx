import Link from "next/link";
import { Backdrop } from "@/components/backdrop";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <Backdrop className="h-1/2 rounded-xl" />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Want to talk AWS, architecture, or how a bar runs like a production system? Say hello.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={`mailto:${DATA.contact.email}`} className="bg-brand text-white rounded-xl px-5 h-10 inline-flex items-center text-sm font-medium">Email me</Link>
          <Link href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="border bg-background rounded-xl px-5 h-10 inline-flex items-center text-sm font-medium">LinkedIn</Link>
          <Link href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="border bg-background rounded-xl px-5 h-10 inline-flex items-center text-sm font-medium">GitHub</Link>
        </div>
      </div>
    </div>
  );
}

