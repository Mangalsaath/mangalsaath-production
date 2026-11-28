import styles from "./LandingPage.module.css";

const steps = [
  {
    title: "Create your profile",
    detail: "Share what matters to you, from your interests and background to what you’re looking for in a partner.",
  },
  {
    title: "Discover matches",
    detail: "Browse profiles and narrow your search by location, community and other preferences.",
  },
  {
    title: "Express interest",
    detail: "Found someone you’d like to know? Send an interest and take the next step when it’s mutual.",
  },
];

export default function LandingPage({ signedIn, stats, onNavigate, children }) {
  const startView = signedIn ? "dashboard" : "register";
  const startLabel = signedIn ? "Open my dashboard" : "Create free profile";
  const community = [
    ["Registered members", stats?.registeredMembers],
    ["Verified profiles", stats?.verifiedProfiles],
    ["Premium members", stats?.premiumMembers],
  ].filter(([, count]) => Number(count) > 0);

  return (
    <div className={styles.landing}>
      <section className={styles.hero} aria-labelledby="landing-title">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Matrimony for Indian families</p>
          <h1 id="landing-title">
            Find someone to <em>share your life with.</em>
          </h1>
          <p className={styles.intro}>
            Meet people who share your values. Discover profiles at your own
            pace and connect when the interest is mutual.
          </p>
          <div className={styles.actions}>
            <button className={styles.primary} onClick={() => onNavigate(startView)}>
              {startLabel}
            </button>
            <button className={styles.secondary} onClick={() => onNavigate("profiles")}>
              Browse matches
            </button>
          </div>
          <ul className={styles.reassurance}>
            <li>Free to get started</li>
            <li>Profile verification</li>
            <li>Privacy controls</li>
          </ul>
        </div>
        <div className={styles.portrait}>
          <img
            src="/hero-indian-couple.jpg"
            alt="A smiling couple dressed in traditional Indian wedding attire"
            width="950"
            height="900"
            fetchPriority="high"
          />
        </div>
      </section>

      {children}

      <section className={styles.journey} aria-labelledby="journey-title">
        <h2 id="journey-title">How MangalSaath works</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, detail }, index) => (
            <li key={title}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.safety} aria-labelledby="safety-title">
        <div>
          <h2 id="safety-title">Connect at your own pace</h2>
          <p>
            Check a profile’s verification status, manage your privacy settings
            and use the Safety Center to learn what to look for before sharing
            personal details.
          </p>
        </div>
        <button className={styles.secondary} onClick={() => onNavigate("safety")}>
          Visit the Safety Center
        </button>
      </section>

      {community.length > 0 && (
        <section className={styles.community} aria-labelledby="community-title">
          <h2 id="community-title">The MangalSaath community</h2>
          <dl>
            {community.map(([label, count]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{Number(count).toLocaleString("en-IN")}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title">Ready to start your search?</h2>
        <button className={styles.primary} onClick={() => onNavigate(startView)}>
          {startLabel}
        </button>
      </section>
    </div>
  );
}
