<script setup lang="ts">
import { site } from '~/data/site'
usePageSeo({
  title: 'Privacy Policy | Hive Ecommerce',
  description: 'How Hive Ecommerce collects, uses, stores and protects personal data submitted through this website and during client engagements.',
  path: '/privacy-policy/',
  breadcrumbs: [{ name: 'Privacy Policy', path: '/privacy-policy/' }],
})
const entity = site.legalName || 'Hive Ecommerce'
const email = site.contact.email || 'the email address on our Contact page'
</script>

<template>
  <BlocksLegalPage title="Privacy Policy" updated="November 18, 2026">
    <p>This policy explains how {{ entity }} (“Hive”, “we”, “us”) handles personal data when you visit hiveecommerce.com, contact us, request an audit or work with us.</p>
    <h2>1. Data we collect</h2>
    <ul>
      <li><strong>Information you give us:</strong> name, email, company, store URL, marketplace details, business ranges you choose to share, and the content of your messages.</li>
      <li><strong>Client account data:</strong> when you engage us, marketplace reports and data you grant access to through user permissions you control.</li>
      <li><strong>Technical data:</strong> IP address (used for security and rate limiting), browser type and pages visited. Analytics run only where enabled and, where required, only with your consent.</li>
    </ul>
    <h2>2. How we use it</h2>
    <ul>
      <li>To reply to inquiries, prepare audits and proposals, and deliver contracted services.</li>
      <li>To protect our website from spam and abuse.</li>
      <li>To improve our website and content using aggregated analytics.</li>
    </ul>
    <p>We do not sell personal data and we do not use client account data for any purpose other than delivering the services you asked for.</p>
    <h2>3. Legal bases (UK/EU)</h2>
    <p>We rely on your consent (form submissions), our legitimate interests (responding to business inquiries, security) and contract performance (client work).</p>
    <h2>4. Sharing</h2>
    <p>We share data only with service providers that help us operate (for example email delivery, hosting and, where used, CRM or analytics tools), under appropriate data protection terms, or where the law requires it.</p>
    <h2>5. International transfers</h2>
    <p>Our team and providers may process data in countries other than yours. Where required, we use appropriate safeguards such as standard contractual clauses.</p>
    <h2>6. Retention</h2>
    <p>Inquiry data is kept for up to 24 months unless we start working together. Client data is kept for the duration of the engagement and deleted or returned afterwards, subject to legal obligations.</p>
    <h2>7. Your rights</h2>
    <p>Depending on where you live (including under GDPR, UK GDPR and US state privacy laws), you may have rights to access, correct, delete or restrict use of your data, and to object or withdraw consent. Contact us at {{ email }} to exercise them. You may also complain to your local data protection authority.</p>
    <h2>8. Security</h2>
    <p>We use encrypted connections, least-privilege access to client accounts and restricted internal access to personal data.</p>
    <h2>9. Contact</h2>
    <p>Questions about this policy: {{ email }}.</p>
  </BlocksLegalPage>
</template>
