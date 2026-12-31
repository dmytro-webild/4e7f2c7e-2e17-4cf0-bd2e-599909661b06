import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import MetricsOdometerColumns from "@/components/sections/metrics/MetricsOdometerColumns";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import ContactVisitChequer from "@/components/sections/contact/ContactVisitChequer";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Sharp fades at any hour"
          description="24/7 Las Vegas cuts in the chair or at your door. Veteran-owned grooming on East Tropicana Ave with mobile service."
          stats={[
            {
              value: "24/7",
              label: "Open daily"
            },
            {
              value: "4.9",
              label: "Google rating"
            },
            {
              value: "647",
              label: "Client reviews"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/front-view-baber-shop-chiar_23-2148506341.jpg"
          imageAlt="empty red leather barber chair"
          primaryButton={{
            text: "Call (702) 504-3321",
            href: "tel:7025043321"
          }}
          secondaryButton={{
            text: "Read reviews",
            href: "#testimonial-highlight-skip"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "Black-owned, veteran-owned, and LGBTQ+ friendly, our laid-back chair welcomes everyone across"
            },
            {
              text: "late nights and early mornings.",
              highlight: true
            },
            {
              text: "From kid's cuts to last-minute appointments, we listen closely and deliver"
            },
            {
              text: "clean work and real respect.",
              highlight: true
            }
          ]}
          author={{
            name: "Regal",
            role: "Owner and Barber"
          }}
          photos={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-man-barbershop_23-2148506245.jpg",
              imageAlt: "Close-up view of man at barbershop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-bearded-hipster-male-violet-jacket-grey-vignette-background_613910-1946.jpg",
              imageAlt: "Thoughtful bearded hipster male in a violet jacket on grey vignette background."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Cuts, shaves, and house calls"
          items={[
            {
              title: "Precision fades",
              description: "Crisp lineups, smooth blends, and CEO cuts tailored to how you wear your hair.",
              meta: "In-shop · $40–80",
              href: "#contact-visit-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/dry-flower-near-hairdressing-supplies_23-2147711593.jpg",
              imageAlt: "Dry flower near hairdressing supplies"
            },
            {
              title: "Mobile barbering",
              description: "We bring the chair and tools straight to your Las Vegas location.",
              meta: "Mobile · $40–80",
              href: "#contact-visit-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/working-tools-barber-master_651396-126.jpg",
              imageAlt: "Working tools of barber master"
            },
            {
              title: "Hot towel shaves",
              description: "Classic straight-razor finishing and hot towel prep for a clean, sharp look.",
              meta: "Razor · $40–80",
              href: "#contact-visit-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-razor-blade_23-2151102215.jpg",
              imageAlt: "Still life with razor blade"
            },
            {
              title: "Kid's haircuts",
              description: "Patient, unhurried cuts for children and teens in a relaxed shop setting.",
              meta: "Kids · $40–80",
              href: "#contact-visit-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/brown-vintage-leather-chair-stylish-barber-shop_627829-6180.jpg",
              imageAlt: "Brown vintage leather chair at stylish barber shop"
            },
            {
              title: "Beard trims and sculpting",
              description: "Detailed cheek lines, neck tapers, and scissor shaping balanced to your face.",
              meta: "Beard · $40–80",
              href: "#contact-visit-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-selfcare-products_23-2149313040.jpg",
              imageAlt: "Close up on man selfcare products"
            }
          ]}
          viewText="Call"
        />
      </div>

      <div id="metrics-odometer-columns" data-webild-section="MetricsOdometerColumns" data-webild-section-id="MetricsOdometerColumns-1" data-section="metrics-odometer-columns">
        <MetricsOdometerColumns
          title="Rated 4.9 across 647 reviews"
          ariaLabel="CEO Barbershop ratings and availability"
          items={[
            {
              value: 4.9,
              suffix: "/5",
              label: "Google rating"
            },
            {
              value: 647,
              label: "Google reviews"
            },
            {
              value: 24,
              suffix: "/7",
              label: "Open 24 hours"
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="What clients say after the cut"
          ariaLabel="Client testimonials"
          items={[
            {
              quote: "Best fade in Vegas. *Clean lines and a relaxed vibe* every time I stop in.",
              name: "Owen Turner",
              role: "Regular client"
            },
            {
              quote: "*Patient, polite, and great with kids.* My son walked out grinning and asked to come back.",
              name: "Abigail Carter",
              role: "Parent"
            },
            {
              quote: "Called late at night before a big day and still got a *sharp cut without the rush.*",
              name: "Tyler Shaw",
              role: "Local client"
            },
            {
              quote: "He listened to what my son needed and made the *whole haircut comfortable* from start to finish.",
              name: "Katie Graham",
              role: "Parent"
            },
            {
              quote: "Regal is good people and *takes real pride in his work.* Easy recommendation.",
              name: "Callum Henderson",
              role: "Repeat client"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Quick answers"
          ariaLabel="Frequently asked questions"
          items={[
            {
              title: "Are you really open 24 hours?",
              description: "Yes, we are open 24/7. Holiday hours, like New Year's Eve, may vary."
            },
            {
              title: "Do you offer mobile barber service?",
              description: "Yes. Call us to arrange a mobile cut anywhere in the Las Vegas area."
            },
            {
              title: "How much does a haircut cost?",
              description: "Services range from $40 to $80 depending on the cut and whether it is in-shop or mobile."
            },
            {
              title: "Is the shop kid-friendly and inclusive?",
              description: "Yes. We welcome kids, including children who need extra patience, and we are proudly Black-owned, veteran-owned, and LGBTQ+ friendly."
            },
            {
              title: "How do I book an appointment?",
              description: "Call us at (702) 504-3321 anytime to set up your visit or request a mobile cut. Last-minute slots are welcome whenever a chair is open."
            },
            {
              title: "Where is CEO Barbershop located?",
              description: "Find us at 1516 E Tropicana Ave, Las Vegas, NV 89119. Call (702) 504-3321 if you need directions or want to check wait times before heading over."
            }
          ]}
        />
      </div>

      <div id="contact-visit-chequer" data-webild-section="ContactVisitChequer" data-webild-section-id="ContactVisitChequer-1" data-section="contact-visit-chequer">
        <ContactVisitChequer
          title="Visit or call anytime"
          openTitle="Opening hours"
          findLabel="Find us"
          callLabel="Call us"
          writeLabel="Request a time"
          nameLabel="Name"
          emailLabel="Email"
          dayLabel="Preferred day"
          timeLabel="Preferred time"
          messageLabel="Cut or mobile details"
          submitText="Send request"
          sentText="Thanks, we'll confirm your time."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          address="1516 E Tropicana Ave, Las Vegas, NV 89119"
          phone="(702) 504-3321"
          email=""
          hours={[
            {
              day: "Monday – Sunday",
              hours: "Open 24 hours"
            }
          ]}
          askTime
        />
      </div>
    </>
  );
}
