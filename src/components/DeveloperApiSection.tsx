import { Code2, Database, MessageSquareText, Workflow } from "lucide-react";

export function DeveloperApiSection() {
  const items = [
    { icon: MessageSquareText, title: "WhatsApp messaging", description: "Build customer notifications and conversations using the WhatsApp Business Platform." },
    { icon: Workflow, title: "Workflow automation", description: "Reduce repetitive work with automated routing, follow-ups and business processes." },
    { icon: Database, title: "CRM integrations", description: "Connect WhatsApp interactions with the customer data and tools your team already uses." },
    { icon: Code2, title: "Custom software integration", description: "Work with your technical team to connect systems through APIs and tailored integrations." },
  ];
  return <section className="bg-gray-50 py-20"><div className="container mx-auto px-4"><div className="mb-14 text-center"><h2 className="mb-4 text-3xl font-bold">Automation that works with your business</h2><p className="mx-auto max-w-2xl text-muted-foreground">From customer-facing chat experiences to the systems behind them, Axinite helps bring your communication workflows together.</p></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{items.map(item => <div key={item.title} className="rounded-xl border bg-white p-6 shadow-sm"><item.icon className="mb-5 h-8 w-8 text-green-600" /><h3 className="mb-2 text-lg font-semibold">{item.title}</h3><p className="text-sm text-muted-foreground">{item.description}</p></div>)}</div></div></section>;
}
