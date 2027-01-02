import display from "@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2?url";
import { createFileRoute } from "@tanstack/react-router";

import {
  Footer,
  Header,
  Hero,
  Install,
  MiniDial,
  Pipe,
  Steps,
  Ways,
  useSession,
} from "@/components/conduit";

import "@/lib/styles/conduit.css";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      // The headline font, early enough that the words never change shape
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: display,
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: LandingPage,
});

/**
 * Landing page.
 */
function LandingPage() {
  const controls = useSession();

  return (
    <div className="conduit">
      <Pipe allowed={controls.session.allowed} />
      <Header />

      <main>
        <Hero {...controls} />
        <Steps {...controls} />
        <Ways />
        <Install />
      </main>

      <MiniDial session={controls.session} />
      <Footer />
    </div>
  );
}
