import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-balance">Get in touch with us</h2>
            <p className="text-gray-600 mb-8 text-pretty leading-relaxed">
              Whether you have questions about our services, need assistance finding a property, or want to schedule a
              consultation, we're here to help.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">General Inquiries</h3>
                <p className="text-gray-600">info@newspulse.com</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-gray-600">+1 (555) 123-456</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Address</h3>
                <p className="text-gray-600">789 Elm Street, Springfield, Illinois 62704</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <Input placeholder="Your first name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <Input placeholder="Your last name" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" placeholder="Your email address" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input type="tel" placeholder="Your phone number" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea placeholder="Tell us about your needs..." rows={4} />
              </div>
              <Button className="w-full bg-gray-900 hover:bg-gray-800">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
