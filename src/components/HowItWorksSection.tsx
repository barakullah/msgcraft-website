import { UserPlus, Plug, Workflow } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    { icon: UserPlus, title: "Plan your WhatsApp setup", description: "We learn about your business, customer journeys and the WhatsApp number you want to use." },
    { icon: Plug, title: "Connect the official platform", description: "We guide eligible businesses through WhatsApp Business Platform onboarding and number connection." },
    { icon: Workflow, title: "Automate and integrate", description: "Configure chat flows, notifications and integrations with your CRM or existing business tools." },
  ];
  return <section id="features" className="py-20"><div className="container mx-auto px-4"><div className="mb-16 text-center"><h2 className="mb-4 text-3xl font-bold">From setup to smarter conversations</h2><p className="mx-auto max-w-2xl text-muted-foreground">A practical process to connect WhatsApp with the way your business works.</p></div><div className="grid gap-8 md:grid-cols-3">{steps.map((step, i) => <div key={step.title} className="rounded-2xl border bg-white p-8 text-center"><div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50"><step.icon className="h-8 w-8 text-green-600" /></div><div className="mb-2 text-xs font-semibold uppercase tracking-widest text-green-700">Step 0{i + 1}</div><h3 className="mb-3 text-xl font-semibold">{step.title}</h3><p className="text-muted-foreground">{step.description}</p></div>)}</div></div></section>;
}
