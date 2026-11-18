<script setup lang="ts">
import { site } from '~/data/site'
usePageSeo({
  title: 'Terms & Conditions | Hive Ecommerce',
  description: 'Terms and conditions for using the Hive Ecommerce website. Client services are governed by separate written agreements.',
  path: '/terms/',
  breadcrumbs: [{ name: 'Terms & Conditions', path: '/terms/' }],
})
const entity = site.legalName || 'Hive Ecommerce'
</script>

<template>
  <BlocksLegalPage title="Terms & Conditions" updated="November 18, 2026">
    <p>These terms govern your use of hiveecommerce.com, operated by {{ entity }}. By using the website you agree to them.</p>
    <h2>1. Website content</h2>
    <p>Content on this website is general information about our services and eCommerce topics. It is not legal, tax or financial advice. Marketplace policies change frequently; confirm details with official sources.</p>
    <h2>2. Services</h2>
    <p>Our services are provided under separate written proposals or agreements, which set out scope, fees, deliverables and terms. Nothing on this website is a binding offer.</p>
    <h2>3. No guarantees</h2>
    <p>Marketplace results depend on many factors outside our control, including platform policies, competition and demand. We do not guarantee specific sales, rankings, advertising metrics or account outcomes.</p>
    <h2>4. Demo work</h2>
    <p>Projects labelled “Demo concept” were created by Hive to illustrate our approach. They feature fictional brands and do not represent client results.</p>
    <h2>5. Intellectual property</h2>
    <p>Website content, design and code belong to {{ entity }} or its licensors. Marketplace names are trademarks of their respective owners and are used only to describe the platforms we work on; no affiliation or endorsement is implied.</p>
    <h2>6. Acceptable use</h2>
    <p>Do not misuse the website, attempt to disrupt it, submit spam or upload unlawful content through our forms.</p>
    <h2>7. Liability</h2>
    <p>To the extent permitted by law, we are not liable for indirect or consequential losses arising from use of this website.</p>
    <h2>8. Changes and governing law</h2>
    <p>We may update these terms from time to time. The governing law and jurisdiction will be stated here once confirmed.</p>
  </BlocksLegalPage>
</template>
