import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function FaqSection() {
  const faqs = [
    { question: "What is the WhatsApp Business Platform?", answer: "It is Meta's business messaging platform that enables businesses to communicate with customers through approved integrations, automation and connected software." },
    { question: "Can I keep using the WhatsApp Business App on my phone while using the API?", answer: "For eligible businesses and supported onboarding flows, Meta's WhatsApp Coexistence feature can allow the same phone number to be used with the WhatsApp Business App and the WhatsApp Business Platform. Availability, eligibility and feature behaviour depend on Meta's current requirements and the onboarding method." },
    { question: "Do I need to stop using WhatsApp on my mobile?", answer: "Not necessarily. With eligible WhatsApp Coexistence onboarding, you can continue using the WhatsApp Business App on your mobile while also connecting the number to the platform for supported API workflows." },
    { question: "Can you connect WhatsApp with my CRM?", answer: "We can assess your CRM and integration requirements and propose an approach based on the systems and APIs available." },
    { question: "Can you build chatbots and automated workflows?", answer: "Yes. We can help plan and implement automated customer journeys, routing, notifications and integrations, subject to WhatsApp policies and platform capabilities." },
    { question: "Is WhatsApp Coexistence available for every number?", answer: "No. Coexistence is subject to Meta's eligibility rules, supported countries, account setup and onboarding flow. We will check your situation before recommending this option." },
  ];
  return <section id="faq" className="bg-gray-50 py-20"><div className="container mx-auto px-4"><div className="mb-14 text-center"><h2 className="mb-4 text-3xl font-bold">Frequently asked questions</h2><p className="mx-auto max-w-2xl text-muted-foreground">A few things businesses commonly ask before getting started.</p></div><div className="mx-auto max-w-3xl"><Accordion type="single" collapsible className="w-full">{faqs.map((faq, i) => <AccordionItem key={faq.question} value={`faq-${i}`}><AccordionTrigger>{faq.question}</AccordionTrigger><AccordionContent>{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></div></div></section>;
}
