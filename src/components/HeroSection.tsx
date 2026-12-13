import { ArrowRight, CheckCircle2, MessageCircle, Workflow } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 py-20 lg:py-28">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-4 py-2 text-sm text-green-800">
            <span className="h-2 w-2 rounded-full bg-green-500" /> WhatsApp automation for modern businesses
          </div>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">Turn WhatsApp conversations into <span className="text-green-600">better customer experiences.</span></h1>
          <p className="mb-8 max-w-xl text-lg text-muted-foreground">Build meaningful customer journeys with the official WhatsApp Business Platform, intelligent automation and integrations that fit your workflows.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90">Discuss your project <ArrowRight className="h-4 w-4" /></a>
            <a href="#coexistence" className="inline-flex h-12 items-center justify-center rounded-md border bg-white px-6 font-medium hover:bg-accent">Explore WhatsApp Coexistence</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Official platform integrations</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Human + automated workflows</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-5 rounded-[2rem] bg-green-200/40 blur-2xl" />
          <div className="relative rounded-3xl border bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center gap-3 border-b pb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100"><MessageCircle className="h-6 w-6 text-green-700" /></div>
              <div><p className="font-semibold">Customer conversation</p><p className="text-xs text-muted-foreground">A connected customer journey</p></div>
              <span className="ml-auto rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">Connected</span>
            </div>
            <div className="space-y-4">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-gray-100 p-4 text-sm">Hi! I’d like to know more about your services.</div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-green-600 p-4 text-sm text-white">Absolutely. I can help with that. What would you like to explore?</div>
              <div className="flex items-center gap-3 rounded-xl border p-4"><Workflow className="h-5 w-5 text-green-600" /><div><p className="text-sm font-semibold">Automation workflow</p><p className="text-xs text-muted-foreground">Route enquiries, trigger follow-ups and connect your tools.</p></div></div>
            </div>
            <p className="mt-5 text-center text-xs text-muted-foreground">Illustrative interface. Actual features depend on your setup and Meta eligibility.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
