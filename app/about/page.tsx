import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-96 overflow-hidden mb-12">
          <Image src="/placeholder.svg?height=600&width=1200" alt="About KKMotorworld" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="font-serif text-5xl font-bold text-white text-center">About KKMotorworld</h1>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At KKMotorworld, we are dedicated to providing discerning drivers with access to the finest vehicles in
                the world. Our mission is to match each customer with their perfect vehicle while delivering exceptional
                service and transparent dealings.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With over 15 years of experience in the luxury automotive market, we have built a reputation for
                excellence, integrity, and an uncompromising commitment to customer satisfaction.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image src="/images/gglwdshaqaapexd.png" alt="Our showroom" fill className="object-cover" />
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Excellence",
                  description: "We strive for perfection in every aspect of our service and vehicle selection.",
                },
                {
                  title: "Integrity",
                  description: "Transparent dealings and honest communication with all our clients.",
                },
                {
                  title: "Passion",
                  description: "Our deep love for automobiles drives everything we do.",
                },
              ].map((value, idx) => (
                <div key={idx} className="bg-card rounded-lg p-8 border border-border text-center">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="bg-secondary rounded-lg p-12 mb-20">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-8 text-center">Expert Team</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              Our dedicated team of automotive experts, service specialists, and customer care professionals are
              committed to ensuring your experience with KKMotorworld exceeds expectations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { role: "Founder & CEO", name: "Michael Sterling" },
                { role: "Sales Director", name: "Sarah Anderson" },
                { role: "Service Manager", name: "James Wilson" },
                { role: "Finance Manager", name: "Robert Chen" },
              ].map((member, idx) => (
                <div key={idx} className="text-center">
                  <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={
                        idx === 0
                          ? "/images/gglwdshaqaapexd.png"
                          : `/placeholder.svg?height=300&width=300&query=professional portrait automotive expert`
                      }
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-semibold text-foreground">{member.name}</h4>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-12 text-center">
            <h2 className="font-serif text-4xl font-bold text-primary-foreground mb-4">Ready to Begin?</h2>
            <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Explore our inventory of premium vehicles or contact us for a personalized consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link href="/inventory">Browse Vehicles</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
