import { customContact } from "../../lib/catalog";
import { DiagnosticScreen, WorkshopTour } from "./Screens";
import "./diagnostics.css";

const title = "Technician Diagnostics | Bootable USB hardware tests";
const description =
  "Preview Technician Diagnostics, an offline USB toolkit for PC repair shops. See a memory fault, live temperature charts and a workshop alert in the alpha build.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/technician-diagnostics/" },
  openGraph: {
    title,
    description,
    url: "/technician-diagnostics/",
    images: [
      {
        url: "/images/diagnostics/monitoring.png",
        width: 1600,
        height: 1000,
        alt: "Technician Diagnostics live monitoring with simulated CPU and temperature readings",
      },
    ],
  },
};

export default function DiagnosticsPreview() {
  return (
    <>
      <section className="hero diagnostic-hero">
        <div className="wrap">
          <a className="crumb" href="/#products">← All software</a>
          <div className="diagnostic-intro">
            <div>
              <p className="eyebrow"><i /> Alpha preview · Bootable USB</p>
              <h1>Technician<br /><em>Diagnostics</em></h1>
              <p className="lead">
                Windows won’t start? Boot the PC from USB and check the
                hardware offline. Test memory, check drive health and watch
                temperatures as the processor comes under load.
              </p>
              <div className="actions">
                <a className="button" href="#workshop">
                  See a sample diagnosis <span aria-hidden="true">↓</span>
                </a>
                <a className="quiet-link" href="#early-access">Ask about early access</a>
              </div>
            </div>
            <DiagnosticScreen
              file="monitoring"
              alt="Per-core CPU load, processor temperature and NVMe controller temperature in the live monitoring view"
              caption="Live monitoring · Simulated readings"
              width={1600}
              height={1000}
            />
          </div>
        </div>
      </section>

      <section className="wrap diagnostic-story" id="workshop" aria-labelledby="workshop-heading">
        <p className="eyebrow dark"><i /> Sample workshop case</p>
        <h2 id="workshop-heading">“My laptop keeps freezing.”</h2>
        <p className="diagnostic-intro-text">
          You’ve got three machines on the bench. One customer says their
          laptop freezes after twenty minutes. Follow a simulated test run
          from the first checks to the moment a memory test fails.
        </p>
        <WorkshopTour />
      </section>

      <section className="diagnostic-report">
        <div className="wrap diagnostic-report-grid">
          <div>
            <p className="eyebrow dark"><i /> At the counter</p>
            <h2>What do you tell the customer?</h2>
            <p>
              Technician Diagnostics saves two local HTML reports. Keep the test
              details with the job and give the customer a summary of what passed,
              what failed and what still needs checking.
            </p>
          </div>
          <blockquote>
            “We reproduced a memory error. The next step is to test the
            modules individually before quoting for a replacement.”
            <footer>How you might explain this result</footer>
          </blockquote>
        </div>
      </section>

      <section className="wrap diagnostic-details" aria-labelledby="alpha-heading">
        <div>
          <h2 id="alpha-heading">Inside the alpha</h2>
          <p>
            This preview shows version 0.1.5 using demo data. Testing on
            physical PCs is still in progress.
          </p>
        </div>
        <div>
          <details open>
            <summary>Which computers is it for?</summary>
            <p>
              The current build targets 64-bit Intel and AMD PCs with BIOS or
              UEFI. It runs independently of the installed operating system.
              Secure Boot, ARM and 32-bit PCs are unsupported in this alpha.
            </p>
          </details>
          <details>
            <summary>Which tests can I run?</summary>
            <p>
              Quick checks cover hardware inventory, SMART and NVMe drive health,
              available temperatures and battery wear. Choose deeper CPU, RAM
              and disk read tests separately. GPU testing depends on compatible
              hardware and sensor support.
            </p>
          </details>
          <details>
            <summary>What happens if a test can’t finish?</summary>
            <p>
              Workshop view shows REVIEW for incomplete, skipped or unsupported
              checks. A recorded failure stays visible as FAIL even if you
              continue. PASS requires every requested check to pass.
            </p>
          </details>
          <details>
            <summary>How does this differ from AI Technician?</summary>
            <p>
              Technician Diagnostics starts from USB and works offline.
              <a href="/technician-toolbox/"> AI Technician</a> runs in Windows
              and lets you discuss diagnostic evidence using your own OpenAI API key.
            </p>
          </details>
        </div>
      </section>

      <section className="wrap diagnostic-interest" id="early-access">
        <div>
          <h2>Would you use this on your bench?</h2>
          <p>
            I’m building Technician Diagnostics for my workshop at iFixTech.
            If you’d like to try it, mention “Technician Diagnostics” in your
            message and tell me which fault you’d tackle first.
          </p>
          <p className="diagnostic-status">
            Private alpha. Pricing and release date are still open.
          </p>
        </div>
        <a className="button" href={customContact}>
          Contact Paul about testing <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
