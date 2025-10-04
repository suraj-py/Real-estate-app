import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "What is NewsPulse All About?",
      answer:
        "NewsPulse is an all-in-one real estate platform that connects buyers, sellers, and renters with their perfect properties. We offer comprehensive listings, expert guidance, and personalized service to make your real estate journey seamless.",
    },
    {
      question: "How Much Does It Cost?",
      answer:
        "Our services vary depending on your needs. For buyers, our consultation is free. For sellers, we offer competitive commission rates. Contact us for a personalized quote.",
    },
    {
      question: "Can I list my property to be sold through you?",
      answer:
        "Yes! We welcome property listings from homeowners looking to sell. Our team will help you with professional photography, pricing strategy, and marketing to ensure your property gets maximum exposure.",
    },
    {
      question: "How do I start the home-buying process?",
      answer:
        "Start by browsing our listings or contacting our team for a consultation. We'll discuss your needs, budget, and preferences, then guide you through every step from property search to closing.",
    },
    {
      question: "Can I schedule an office tour?",
      answer:
        "We'd love to meet you in person. Contact us to schedule a visit to our office where we can discuss your real estate needs in detail.",
    },
    {
      question: "What documents do I need to close a home?",
      answer:
        "Typical documents include proof of identity, proof of income, bank statements, pre-approval letter, and home inspection reports. Our team will provide you with a complete checklist.",
    },
    {
      question: "Do you handle rental properties as well?",
      answer:
        "Yes, we manage both sales and rental properties. Whether you're looking to rent or list a rental property, we can help you find the perfect match.",
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
            <p className="text-gray-600 text-pretty">
              Find answers to common questions about our services, the home-buying process, and more. If you don't see
              your question here, feel free to reach out!
            </p>
          </div>
          <Button className="bg-gray-900 hover:bg-gray-800 whitespace-nowrap ml-4">Contact us</Button>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-left font-medium hover:no-underline">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-gray-600 text-pretty">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
