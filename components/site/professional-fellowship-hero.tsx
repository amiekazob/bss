import { Breadcrumbs, type BreadcrumbItem } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import styles from "./professional-fellowship-hero.module.css";

export function ProfessionalFellowshipHero({
  title = "Professional Fellowship",
  layout = "reference",
  showBreadcrumbsAbove = true,
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Fellowship", href: "/fellowship" },
    { label: "Professional Fellowship" },
  ],
}: {
  title?: string;
  layout?: "reference" | "immersive";
  showBreadcrumbsAbove?: boolean;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const isImmersive = layout === "immersive";
  const titleWords = title.split(/\s+/);
  const titleSplitIndex = Math.ceil(titleWords.length / 2);
  const titleLines = [
    titleWords.slice(0, titleSplitIndex).join(" "),
    titleWords.slice(titleSplitIndex).join(" "),
  ].filter(Boolean);

  return (
    <>
      {showBreadcrumbsAbove && (
        <div className="bg-white py-3 sm:py-4">
          <Container>
            <Breadcrumbs
              className="reference-hero-breadcrumbs"
              items={breadcrumbs}
            />
          </Container>
        </div>
      )}

      <section
        className={`${styles.hero} ${isImmersive ? styles.immersive : styles.reference}`}
        aria-hidden={isImmersive ? undefined : true}
        aria-labelledby={isImmersive ? "professional-fellowship-hero-title" : undefined}
      >
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.ambientGlow} aria-hidden="true" />
        <svg
          className={styles.circuitSvg}
          viewBox={isImmersive ? "0 0 1440 520" : "0 0 1440 340"}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g className={styles.traceBase}>
            {isImmersive ? (
              <>
                <path d="M0 112h185l58 58h138l54-54h145" />
                <path d="M1440 105h-205l-54 54h-141l-52-52H850" />
                <path d="M0 314h245l56-56h174l54 54h139" />
                <path d="M1440 328h-232l-55-55h-178l-55 55h-136" />
                <path d="M344 0v66l44 44v61" />
                <path d="M1080 0v72l-45 45v58" />
              </>
            ) : (
              <>
                <path d="M0 36h215l48 48h143l44-44h176" />
                <path d="M1440 88h-208l-52 52h-142l-48-48H850" />
                <path d="M0 230h235l48-48h160l46 46h150" />
                <path d="M1440 218h-225l-48-48h-165l-48 48h-145" />
                <path d="M352 0v38l42 42v46" />
                <path d="M1088 0v44l-44 44v42" />
              </>
            )}
          </g>
          <g className={styles.traceFlow}>
            {isImmersive ? (
              <>
                <path d="M0 112h185l58 58h138l54-54h145" />
                <path d="M1440 105h-205l-54 54h-141l-52-52H850" />
                <path d="M0 314h245l56-56h174l54 54h139" />
                <path d="M1440 328h-232l-55-55h-178l-55 55h-136" />
              </>
            ) : (
              <>
                <path d="M0 36h215l48 48h143l44-44h176" />
                <path d="M1440 88h-208l-52 52h-142l-48-48H850" />
                <path d="M0 230h235l48-48h160l46 46h150" />
                <path d="M1440 218h-225l-48-48h-165l-48 48h-145" />
              </>
            )}
          </g>
          <g className={styles.chip}>
            {isImmersive ? (
              <>
                <path d="M680 296v23m27-23v23m27-23v23m27-23v23m27-23v23" />
                <path d="M680 408v23m27-23v23m27-23v23m27-23v23m27-23v23" />
                <path d="M628 336h23m-23 27h23m-23 27h23m137-54h23m-23 27h23m-23 27h23" />
                <rect x="651" y="319" width="138" height="89" rx="13" />
                <rect x="670" y="338" width="100" height="51" rx="7" />
                <text x="720" y="371" textAnchor="middle">
                  IC
                </text>
              </>
            ) : (
              <>
                <path d="M686 140v13m23-13v13m23-13v13m23-13v13m23-13v13" />
                <path d="M686 222v13m23-13v13m23-13v13m23-13v13m23-13v13" />
                <path d="M648 164h13m-13 21h13m-13 21h13m113-42h13m-13 21h13m-13 21h13" />
                <rect x="661" y="153" width="112" height="69" rx="11" />
                <rect x="677" y="168" width="80" height="39" rx="6" />
                <text x="717" y="193" textAnchor="middle">
                  IC
                </text>
              </>
            )}
          </g>
          <g className={styles.nodes}>
            {isImmersive ? (
              <>
                <circle cx="243" cy="170" r="4" />
                <circle cx="1181" cy="159" r="4" />
                <circle cx="555" cy="312" r="4" />
                <circle cx="887" cy="328" r="4" />
              </>
            ) : (
              <>
                <circle cx="263" cy="84" r="4" />
                <circle cx="1180" cy="140" r="4" />
                <circle cx="535" cy="228" r="4" />
                <circle cx="886" cy="218" r="4" />
              </>
            )}
          </g>
        </svg>
        {isImmersive && (
          <div className={styles.content}>
            <p className={styles.eyebrow}>BSS · SEMICONDUCTOR PROFESSIONAL COMMUNITY</p>
            <div className={styles.signalLine} aria-hidden="true">
              <span />
            </div>
            <h1 className={styles.immersiveTitle} id="professional-fellowship-hero-title">
              {titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <div className={`${styles.signalLine} ${styles.signalLineSecondary}`} aria-hidden="true">
              <span />
            </div>
          </div>
        )}
      </section>

      {!isImmersive && (
        <div className={styles.titlePanel}>
          <Container>
            <h1 className={styles.title} id="fellowship-page-title">
              {titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
          </Container>
        </div>
      )}
    </>
  );
}
