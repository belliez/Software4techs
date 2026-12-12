import { customContact } from "../../lib/catalog";
import { DiagnosticScreen } from "./Screens";
import "./diagnostics.css";

const title = "Technician Diagnostics | Bootable USB PC diagnostics";
const description =
  "Test PC hardware from USB, even when Windows won’t start. Check memory, storage and CPU stability offline, then give your customer a clear report.";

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
        url: "/images/diagnostics/startup.png",
        width: 1280,
        height: 800,
        alt: "Technician Diagnostics starting from USB",
      },
    ],
  },
};

export default function TechnicianDiagnostics() {
  return (
    <>
      <section className="hero diagnostic-hero">
        <div className="wrap">
          <a className="crumb" href="/#products">← All software</a>
          <div className="diagnostic-intro">
            <div>
              <p className="eyebrow"><i /> Bootable USB for PC repair shops</p>
              <h1>Technician<br /><em>Diagnostics</em></h1>
              <p className="lead">
                Windows won’t start? Boot from USB, test the hardware offline
                and give your customer a clear report before you quote for
                the repair.
              </p>
              <div className="actions">
                <a className="button" href="#licensing">
                  Request pricing <span aria-hidden="true">↓</span>
                </a>
                <a className="quiet-link" href="#workshop">Explore the tests</a>
              </div>
            </div>
            <DiagnosticScreen
              file="startup"
              alt="Technician Diagnostics startup screen showing a processor, memory, graphics card and SSD"
              caption="USB startup · Secure Boot enabled"
            />
          </div>
        </div>
      </section>

      <section className="wrap diagnostic-story" id="workshop" aria-labelledby="workshop-heading">
        <p className="eyebrow dark"><i /> In the workshop</p>
        <h2 id="workshop-heading">Start with the fault in front of you.</h2>
        <p className="diagnostic-intro-text">
          Run a quick health check at intake or go straight to a suspect
          component. Each test shows its progress, findings and supporting
          evidence in the same dashboard.
        </p>
        <div className="diagnostic-tour">
          <div className="diagnostic-options">
            <details open>
              <summary>Freezing and random restarts</summary>
              <p>
                Run CPU verification and 18 memory test patterns. Watch
                per-core load and available temperature readings. If a
                memory test fails, the session pauses and records the pattern.
              </p>
            </details>
            <details>
              <summary>Slow PCs and suspect drives</summary>
              <p>
                Review SMART and NVMe health before choosing a quick, random
                or full disk read. If the drive reports poor health or its
                status is unknown, the software blocks intensive scans.
              </p>
            </details>
            <details>
              <summary>Short battery life</summary>
              <p>
                Compare the battery’s reported full-charge capacity with its
                original design capacity. Where supported, run a separate
                discharge check to investigate a customer’s complaint.
              </p>
            </details>
            <details>
              <summary>Graphics faults</summary>
              <p>
                Identify the graphics hardware, then check memory, computation
                and rendering on compatible GPUs with temperature monitoring.
              </p>
            </details>
          </div>
          <DiagnosticScreen
            file="dashboard"
            alt="The Technician Diagnostics dashboard with quick, full and individual component tests"
            caption="Diagnostic workspace · Version 0.1.6"
          />
        </div>
      </section>

      <section className="diagnostic-report">
        <div className="wrap diagnostic-report-grid">
          <div>
            <p className="eyebrow dark"><i /> Workshop view</p>
            <h2>See the result from the next bench.</h2>
            <p>
              Press W for a full-screen result while you work on another PC.
              A failure pauses the session. You decide whether to stop or
              carry on with the remaining checks.
            </p>
          </div>
          <dl className="diagnostic-outcomes">
            <div>
              <dt>PASS</dt>
              <dd>Every requested check completed and passed.</dd>
            </div>
            <div>
              <dt>REVIEW</dt>
              <dd>A warning, skipped test or incomplete check needs your attention.</dd>
            </div>
            <div>
              <dt>FAIL</dt>
              <dd>A test failed. The result stays on record even if you continue.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap diagnostic-details" aria-labelledby="reports-heading">
        <div>
          <h2 id="reports-heading">Two reports from one test session.</h2>
          <p>
            The technician
            report keeps the detailed evidence for your job file. The
            customer report summarises the findings and shows which checks
            you completed. Both open in a web browser.
          </p>
        </div>
        <div>
          <details open>
            <summary>Can I leave Secure Boot on?</summary>
            <p>
              Yes, on compatible UEFI PCs. Version 0.1.6 uses a signed Ubuntu
              boot chain that requires firmware trust in the Microsoft 2011
              third-party UEFI CA. It passed two virtual-machine boots with
              Secure Boot enabled. Compatibility varies by firmware.
            </p>
          </details>
          <details>
            <summary>Which PCs can I test?</summary>
            <p>
              Technician Diagnostics targets 64-bit Intel and AMD PCs with
              legacy BIOS or UEFI. Older processors may use the text interface.
              Available sensors and tests depend on the hardware.
            </p>
          </details>
          <details>
            <summary>Can I take the reports back to my Windows PC?</summary>
            <p>
              The USB has a separate exFAT area for reports, test history,
              settings and your Windows tools. Open the HTML reports in a
              browser at the counter. The diagnostic session runs offline.
            </p>
          </details>
          <details>
            <summary>Does it change the customer’s drive?</summary>
            <p>
              Startup leaves the customer’s drives unmounted. Quick and full
              profiles exclude write tests. A temporary-file write test
              requires you to select an eligible volume and authorise that run.
            </p>
          </details>
          <details>
            <summary>Do I need Technician Toolbox?</summary>
            <p>
              No. Technician Diagnostics boots independently from USB.
              For work inside Windows, <a href="/technician-toolbox/">AI Technician</a>{" "}
              helps you investigate faults with your own OpenAI API key.
            </p>
          </details>
        </div>
      </section>

      <section className="wrap diagnostic-interest" id="licensing">
        <div>
          <h2>Technician Diagnostics for your workshop</h2>
          <p>
            I built Technician Diagnostics for my own repair bench at iFixTech.
            For pricing and availability, mention “Technician Diagnostics” and
            how many technicians will use it when you contact me.
          </p>
        </div>
        <a className="button" href={customContact}>
          Enquire about a licence <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
