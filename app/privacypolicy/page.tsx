import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pixley collects, uses, and protects information about families using the Pixley streaming service.",
  alternates: { canonical: "https://usepixley.com/privacypolicy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="December 29, 2026">
      <p>
        Pixley (&ldquo;Pixley,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
        &ldquo;us&rdquo;) respects your privacy and is committed to protecting
        the personal information of families who use our service. This Privacy
        Policy explains how we collect, use, store, and share information when
        you use the Pixley website, mobile applications, and streaming services
        (collectively, the &ldquo;Service&rdquo;).
      </p>
      <p>
        Pixley is a streaming platform designed for children, where parents or
        guardians create and control the channels and content sources available
        to their children.
      </p>
      <p>
        By using the Service, you agree to the collection and use of
        information in accordance with this Privacy Policy.
      </p>

      <Section title="1. Information we collect">
        <p>
          We collect information in several ways to operate and improve the
          Pixley Service.
        </p>
        <h3 className="text-lg font-bold">Information you provide</h3>
        <p>
          When parents or guardians create an account or interact with Pixley,
          we may collect:
        </p>
        <List
          items={[
            "Name",
            "Email address",
            "Account login credentials",
            "Parent profile settings",
            "Channel selections and content preferences",
            "Communications you send to us",
          ]}
        />
        <p>
          Parents are responsible for managing any profiles or viewing
          permissions associated with children using the Service.
        </p>

        <h3 className="text-lg font-bold">Information collected automatically</h3>
        <p>
          When you use Pixley, we may automatically collect certain technical
          information, including:
        </p>
        <List
          items={[
            "Device type",
            "Operating system",
            "Browser type",
            "IP address",
            "App usage data",
            "Streaming activity within the Pixley platform",
            "Performance and diagnostic information",
          ]}
        />
        <p>
          This information helps us operate, maintain, and improve the Service.
        </p>

        <h3 className="text-lg font-bold">App usage measurement</h3>
        <p>
          We use a random identifier created for each app installation to
          measure app usage &mdash; including which screens and features are
          used, which videos are played and for how long, and where parents
          drop off during sign-up or subscription &mdash; only to operate and
          improve Pixley. This identifier is not linked to your account, name,
          or email address. It is not used for advertising, and it is not used
          to track you or your child across other apps or websites. We store
          these usage records on systems we operate through our service
          providers.
        </p>

        <h3 className="text-lg font-bold">Google account information (OAuth)</h3>
        <p>
          Pixley may allow parents to sign in using Google OAuth 2.0 or connect
          a Google account to import or manage video content from supported
          services such as YouTube.
        </p>
        <p>
          If you authorize Pixley to access your Google account, we may receive
          certain information depending on the permissions granted, such as:
        </p>
        <List
          items={[
            "Basic profile information (name, email address)",
            "YouTube account identifiers",
            "Channel or playlist information necessary to display selected content within Pixley",
          ]}
        />
        <p>
          Pixley&rsquo;s use of information received from Google APIs will
          adhere to the Google API Services User Data Policy, including the
          Limited Use requirements.
        </p>
        <p>
          We do not sell Google user data and do not use Google user data for
          advertising purposes.
        </p>

        <h3 className="text-lg font-bold">Subscription and purchase information</h3>
        <p>
          Pixley subscriptions are purchased through Apple and managed with
          RevenueCat, our subscription service provider. When you start a free
          trial or subscribe, RevenueCat receives:
        </p>
        <List
          items={[
            "Your Pixley account ID",
            "Your email address",
            "Your purchase history (plan, free trial, and renewal status)",
          ]}
        />
        <p>
          We use this information only to unlock your subscription and keep it
          working across your devices. Apple processes all payments; Pixley
          does not receive or store your payment card details. This
          information is not used for advertising.
        </p>
      </Section>

      <Section title="2. How we use information">
        <p>We use collected information to:</p>
        <List
          items={[
            "Provide and operate the Pixley streaming service",
            "Allow parents to manage and control content channels",
            "Personalize user experience",
            "Authenticate users and maintain account security",
            "Process and manage subscriptions",
            "Measure app usage and improve Pixley, including understanding which content families watch and for how long",
            "Improve product functionality and performance",
            "Provide customer support",
            "Comply with legal obligations",
          ]}
        />
        <p>
          We only access the minimum data necessary to provide these services.
        </p>
      </Section>

      <Section title="3. Children&rsquo;s privacy">
        <p>
          Pixley is designed for use by children under the supervision of a
          parent or guardian.
        </p>
        <p>Parents control:</p>
        <List
          items={[
            "Which content sources are available",
            "What channels appear in the child&rsquo;s interface",
            "Any connected accounts",
          ]}
        />
        <p>
          Pixley does not knowingly collect personal information directly from
          children without parental involvement. App usage measurement, as
          described above, is collected through the parent&rsquo;s device, is
          not linked to a child&rsquo;s identity, and is not used for
          advertising or to track children across other apps or websites.
        </p>
        <p>Parents or guardians can contact us at any time to:</p>
        <List
          items={[
            "Review information associated with their account",
            "Request deletion of account data",
            "Ask questions about children&rsquo;s privacy",
          ]}
        />
      </Section>

      <Section title="4. How we share information">
        <p>Pixley does not sell personal information.</p>
        <p>We may share information in limited situations:</p>
        <h3 className="text-lg font-bold">Service providers</h3>
        <p>
          We may share information with trusted service providers who help
          operate the platform, such as:
        </p>
        <List
          items={[
            "Cloud hosting providers",
            "Authentication services",
            "Subscription management providers (RevenueCat)",
            "Analytics providers",
            "Customer support tools",
          ]}
        />
        <p>
          These providers are contractually obligated to protect your
          information.
        </p>
        <h3 className="text-lg font-bold">Legal requirements</h3>
        <p>We may disclose information if required to:</p>
        <List
          items={[
            "Comply with applicable laws or regulations",
            "Respond to lawful government requests",
            "Protect the safety and security of Pixley, our users, or the public",
          ]}
        />
      </Section>

      <Section title="5. Data security">
        <p>
          Pixley implements industry-standard technical and organizational
          safeguards to protect your data, including:
        </p>
        <List
          items={[
            "Secure encrypted connections (HTTPS)",
            "Access controls",
            "Secure cloud infrastructure",
            "Monitoring for unauthorized access",
          ]}
        />
        <p>However, no online service can guarantee absolute security.</p>
      </Section>

      <Section title="6. Data retention and account deletion">
        <p>We retain personal information only as long as necessary to:</p>
        <List
          items={[
            "Provide the Pixley service",
            "Maintain your account",
            "Comply with legal obligations",
          ]}
        />
        <h3 className="text-lg font-bold">Deleting your account</h3>
        <p>
          You can delete your Pixley account at any time from inside the app:
          go to the <strong>Parents</strong> tab and select{" "}
          <strong>Delete Account</strong>. No email request or support contact
          is required.
        </p>
        <p>
          When you request deletion, your account enters a 7-day recovery
          period during which your information is held but inaccessible. If you
          sign back in within 7 days, your account is restored. After 7 days,
          your account and all associated personal data are{" "}
          <strong>permanently purged</strong> and cannot be restored.
        </p>
        <p>
          App usage records are stored under a random identifier and are not
          linked to your account. We keep them for up to 12 months to measure
          app usage and improve the Service, then delete them.
        </p>
        <p>
          We may retain limited information after the 7-day window only where
          required by law (for example, anti-fraud or financial recordkeeping
          obligations).
        </p>
        <p>
          Deleting your Pixley account does not cancel a subscription
          purchased through Apple. To stop being billed, cancel the
          subscription in your Apple account settings.
        </p>
      </Section>

      <Section title="7. Your privacy rights">
        <p>Depending on your location, you may have rights to:</p>
        <List
          items={[
            "Access personal data we hold about you",
            "Request correction of inaccurate information",
            "Request deletion of your data",
            "Withdraw consent to certain data processing",
          ]}
        />
        <p>
          To exercise these rights, please contact us using the information
          below.
        </p>
      </Section>

      <Section title="8. Third-party services">
        <p>
          Pixley may integrate with third-party services such as YouTube,
          Google authentication, Sign in with Apple, Apple in-app purchases,
          and RevenueCat.
        </p>
        <p>
          These services are governed by their own privacy policies. We
          encourage you to review:
        </p>
        <List
          items={[
            "Google Privacy Policy",
            "YouTube Terms of Service",
            "Apple Privacy Policy",
            "RevenueCat Privacy Policy",
          ]}
        />
        <p>
          Pixley only accesses data necessary to provide the functionality
          requested by the user.
        </p>
      </Section>

      <Section title="9. Changes to this Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time. If we make
          significant changes, we will update the effective date and provide
          notice within the Service or on our website.
        </p>
      </Section>

      <Section title="10. Contact information">
        <p>
          If you have questions about this Privacy Policy or our privacy
          practices, you may contact us at:
        </p>
        <p>
          <strong>Pixley</strong>
          <br />
          Email:{" "}
          <a className="text-coral hover:underline" href="mailto:privacy@usepixley.com">
            privacy@usepixley.com
          </a>
          <br />
          Website:{" "}
          <a className="text-coral hover:underline" href="https://usepixley.com">
            https://usepixley.com
          </a>
        </p>
      </Section>

      <Section title="Google API Services Disclosure">
        <p>
          Pixley&rsquo;s use and transfer of information received from Google
          APIs to any other app will adhere to the Google API Services User
          Data Policy, including the Limited Use requirements.
        </p>
        <p>
          Pixley only uses access to Google user data to provide the
          functionality requested by the user within the Pixley platform.
          Pixley does not sell Google user data and does not use Google user
          data for advertising purposes.
        </p>
        <p>
          Users may revoke Pixley&rsquo;s access to their Google account at any
          time through their Google account security settings.
        </p>
      </Section>
    </LegalLayout>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-cocoa">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="ml-6 list-disc space-y-1">
      {items.map((item) => (
        <li key={item} dangerouslySetInnerHTML={{ __html: item }} />
      ))}
    </ul>
  );
}
