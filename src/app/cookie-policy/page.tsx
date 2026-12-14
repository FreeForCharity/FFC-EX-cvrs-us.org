import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'December 14, 2026'

const P = 'text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]'
const LI = 'text-[14px] text-[#666] leading-[24px] font-[500]'
const TD = 'py-2 pr-4 text-[#666]'

function Section({ n, title }: { n: number; title: string }) {
  return (
    <ol className="list-decimal list-inside pb-[1em]" start={n}>
      <li>
        <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
          <strong>{title}</strong>
        </h2>
      </li>
    </ol>
  )
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#0062cc] underline">
      {children}
    </a>
  )
}

/*
 * Written for this site as it actually runs: a static copy of the charity's
 * own pages with the FFC footer and cookie notice added. It loads no
 * analytics, advertising, session-recording or donation scripts (GTM_ID is
 * empty), so the template's sections about Google Analytics, Clarity, the
 * Meta Pixel, Google Ads, Microsoft Forms and Zeffy were removed. Revisit this
 * page if any of those are switched on.
 */
export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className={P}>
            <em>Last Updated: {LAST_UPDATED}</em>
          </p>

          <Section n={1} title="What Are Cookies?" />
          <p className={P}>
            Cookies are small text files that a website places on your device. Websites can also
            keep small amounts of information in your browser&apos;s own storage (often called local
            storage). This policy covers both.
          </p>

          <Section n={2} title="The Short Version" />
          <p className={P}>
            This website sets <strong>one cookie</strong>, which remembers whether you accepted or
            declined the cookie notice. We do not use analytics, advertising, tracking or
            session-recording cookies, and we do not sell or share your information for advertising.
          </p>

          <Section n={3} title="Cookies and Storage on This Site" />

          <p className={P}>
            <strong>3.1 Necessary Cookie (Always Active)</strong>
          </p>
          <p className={P}>
            This cookie stores the choice you make in the cookie notice so the notice does not
            appear on every page. It holds no personal information.
          </p>
          <div className="overflow-x-auto pb-[1em]">
            <table className="w-full text-[14px] border-collapse">
              <thead>
                <tr className="border-b border-[#ddd]">
                  <th className="py-2 pr-4 text-left text-[#333]">Cookie Name</th>
                  <th className="py-2 pr-4 text-left text-[#333]">Purpose</th>
                  <th className="py-2 text-left text-[#333]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={`${TD} font-mono`}>cookie-consent</td>
                  <td className={TD}>Stores your cookie notice choice</td>
                  <td className="py-2 text-[#666]">12 months</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className={P}>
            <strong>3.2 Voice and Chat Assistant (ElevenLabs)</strong>
          </p>
          <p className={P}>
            Some pages include &ldquo;Cav&rdquo;, a voice and chat assistant provided by ElevenLabs.
            Its program is downloaded from unpkg.com when the page opens. If you start a
            conversation, ElevenLabs receives what you say or type and may store information in your
            browser to keep the conversation working. The assistant is not a crisis service: if you
            or someone you know is in crisis, dial 988 and press 1 for the Veterans Crisis Line. See
            the <Ext href="https://elevenlabs.io/privacy-policy">ElevenLabs Privacy Policy</Ext>.
          </p>

          <p className={P}>
            <strong>3.3 Images from Other Websites</strong>
          </p>
          <p className={P}>
            A few images, such as sponsor logos, are loaded directly from other websites, including
            Google (gstatic.com), LinkedIn (licdn.com) and a sponsor&apos;s image service. Those
            websites receive your IP address and browser details when the image loads, under their
            own policies. This site does not ask them to set cookies.
          </p>

          <Section n={4} title="How to Manage Cookies" />
          <p className={P}>
            <strong>4.1 The Cookie Notice</strong>
          </p>
          <p className={P}>
            When you first visit, a notice lets you <strong>Accept</strong> or{' '}
            <strong>Decline</strong>. Either way, only the necessary cookie above is set, because
            this site has no optional cookies. You can reopen the notice at any time with the{' '}
            <strong>Cookie settings</strong> link in the footer.
          </p>
          <p className={P}>
            <strong>4.2 Browser Settings</strong>
          </p>
          <p className={P}>Most web browsers let you:</p>
          <ul className="list-inside list-disc space-y-[4px] pb-[1em]">
            <li className={LI}>See the cookies and site data stored, and delete them</li>
            <li className={LI}>Block third-party cookies</li>
            <li className={LI}>Block cookies from specific websites, or all cookies</li>
            <li className={LI}>Delete all cookies when you close the browser</li>
          </ul>
          <p className={P}>
            If you block all cookies, the cookie notice will appear on every page you visit.
          </p>

          <Section n={5} title="Do Not Track and Global Privacy Control" />
          <p className={P}>
            Because this site does not sell or share personal information for advertising, there is
            nothing for a Global Privacy Control (GPC) or Do Not Track signal to switch off. Your
            browser may still send them, and doing so does not change how the site works for you.
          </p>

          <Section n={6} title="Updates to This Cookie Policy" />
          <p className={P}>
            We will update this policy if we add a service that uses cookies or browser storage, and
            change the date at the top of the page when we do.
          </p>

          <Section n={7} title="Contact Us" />
          <p className={P}>If you have questions about our use of cookies, please contact us:</p>
          <ContactDetails />

          <Section n={8} title="More Information" />
          <p className={P}>
            For more about how we handle your personal data, please see our{' '}
            <Link href="/privacy-policy" className="text-[#0062cc] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
