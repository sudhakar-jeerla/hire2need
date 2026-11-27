import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { contactInfo } from "../data";

function Doc({ title, crumb, sections }) {
  return (
    <>
      <PageHero crumbs={[{ label: crumb }]} title={title} subtitle="Please read this page carefully." />
      <section className="section">
        <div className="container">
          <Reveal className="panel legal">
            {sections.map(([h, body]) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{body}</p>
              </div>
            ))}
            <p className="legal__note">
              Questions? Write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* TEMPLATE TEXT – have a lawyer review and adapt before launch. */
export function Privacy() {
  return (
    <Doc
      title="Privacy Policy"
      crumb="Privacy Policy"
      sections={[
        ["Information we collect", "When you apply for a job, submit an enquiry or contact us, we collect the details you provide, such as your name, email, phone number, resume and hiring requirements."],
        ["How we use it", "We use your information to match candidates with openings, respond to enquiries, share relevant job updates and improve our services."],
        ["Sharing", "Candidate profiles may be shared with employers for roles you have applied to or agreed to be considered for. We do not sell your personal data."],
        ["Data security & retention", "We take reasonable steps to protect your information and keep it only as long as needed for recruitment or legal purposes."],
        ["Your choices", "You can ask us to access, correct or delete your information, or to stop sending job alerts, at any time."],
      ]}
    />
  );
}

export function Terms() {
  return (
    <Doc
      title="Terms of Use"
      crumb="Terms of Use"
      sections={[
        ["Use of this website", "This website lets job seekers browse and apply for openings and lets employers share hiring requirements. Please provide accurate information."],
        ["Job listings", "Listings are provided for information and may change or close without notice. Applying does not guarantee an interview or offer."],
        ["Recruitment services", "Fees and terms for employer services are agreed in writing between Hire2Need and the employer."],
        ["Acceptable use", "You agree not to misuse the website, submit false information or attempt to disrupt its operation."],
        ["Changes", "We may update these terms from time to time. Continued use of the website means you accept the updated terms."],
      ]}
    />
  );
}
