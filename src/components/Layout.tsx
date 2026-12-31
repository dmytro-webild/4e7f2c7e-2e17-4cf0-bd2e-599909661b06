import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="CEO Barbershop"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
              href: "#statement-highlight-quote-1"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Reviews",
              href: "#testimonial-highlight-skip"
            },
            {
              name: "Contact",
              href: "#contact-visit-chequer"
            }
          ]}
          cta={{
            text: "Book by phone »",
            href: "#contact-visit-chequer"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/4e7f2c7e-2e17-4cf0-bd2e-599909661b06-1798705471280.svg"
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="CEO Barbershop"
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About",
                  href: "#statement-highlight-quote-1"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Reviews",
                  href: "#testimonial-highlight-skip"
                },
                {
                  text: "FAQ",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Visit",
              links: [
                {
                  text: "Open 24 hours",
                  href: "#contact-visit-chequer"
                },
                {
                  text: "Mobile grooming",
                  href: "#services"
                },
                {
                  text: "Get directions",
                  href: "https://maps.google.com/?q=1516+E+Tropicana+Ave+Las+Vegas+NV"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "(702) 504-3321",
                  href: "tel:7025043321"
                },
                {
                  text: "1516 E Tropicana Ave, Las Vegas, NV 89119",
                  href: "https://maps.google.com/?q=1516+E+Tropicana+Ave+Las+Vegas+NV"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 CEO Barbershop. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/4e7f2c7e-2e17-4cf0-bd2e-599909661b06-1798705471280.svg"
        />
      </footer>
    </div>
  );
}
