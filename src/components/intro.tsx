import BlurFadeText from "@/components/magicui/blur-fade-text";

export function Intro({ delay }: { delay: number }) {
  return (
    <>
      <h1><BlurFadeText delay={delay} className="text-3xl font-semibold tracking-tighter text-balance sm:text-4xl lg:text-5xl" yOffset={8} text="AWS Certified Solutions Architect" /></h1>
      <BlurFadeText className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl" delay={delay} text="Hi, I'm Julio Interiano. I design and build apps on AWS, and I'm currently working as IT support." />
    </>
  );
}
