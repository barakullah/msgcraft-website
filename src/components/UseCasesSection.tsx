import { Bot, Bell, Headphones, ShoppingBag, CalendarCheck, Users } from "lucide-react";

export function UseCasesSection() {
  const useCases = [
    { icon: Bot, title: "Automated FAQs", description: "Help customers get quick answers to common questions." },
    { icon: Headphones, title: "Customer support", description: "Organise incoming enquiries and support conversations." },
    { icon: Bell, title: "Notifications", description: "Send relevant updates, alerts and service messages." },
    { icon: ShoppingBag, title: "Commerce journeys", description: "Support product enquiries, order updates and customer follow-ups." },
    { icon: CalendarCheck, title: "Bookings & reminders", description: "Help customers request appointments and receive reminders." },
    { icon: Users, title: "Lead management", description: "Capture enquiries and route prospects to the right team." },
  ];
  return <section id="use-cases" className="py-20"><div className="container mx-auto px-4"><div className="mb-14 text-center"><h2 className="mb-4 text-3xl font-bold">Practical ways to use WhatsApp automation</h2><p className="mx-auto max-w-2xl text-muted-foreground">Create more consistent customer experiences across sales, service and operations.</p></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{useCases.map(item => <div key={item.title} className="rounded-xl border p-7 transition-shadow hover:shadow-lg"><item.icon className="mb-4 h-9 w-9 text-green-600" /><h3 className="mb-2 text-lg font-semibold">{item.title}</h3><p className="text-muted-foreground">{item.description}</p></div>)}</div></div></section>;
}
