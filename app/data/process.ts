import type { IconName } from '../types/content'

/** Hive's four-stage operating model, used on Home, About and hub pages. */
export const processSteps: { n: string; title: string; kicker: string; text: string; outputs: string[]; icon: IconName }[] = [
  {
    n: '01',
    title: 'Audit',
    kicker: 'Understand the business',
    text: 'We review your accounts, catalog, advertising, unit economics and competition to find what is holding growth back and where the quickest wins are.',
    outputs: ['Account & PPC audit', 'Unit economics review', 'Prioritized opportunity list'],
    icon: 'audit',
  },
  {
    n: '02',
    title: 'Architect',
    kicker: 'Design the growth plan',
    text: 'We turn findings into a 90-day plan with clear goals, owners, budgets and success metrics, agreed with you before work starts.',
    outputs: ['90-day growth plan', 'KPI targets & reporting setup', 'Roles & communication cadence'],
    icon: 'compass',
  },
  {
    n: '03',
    title: 'Activate',
    kicker: 'Execute with specialists',
    text: 'Advertising, listings, creative and operations specialists execute the plan together, with weekly progress logs so you always know what changed.',
    outputs: ['Campaign & listing changes', 'Creative production', 'Weekly action log'],
    icon: 'rocket',
  },
  {
    n: '04',
    title: 'Amplify',
    kicker: 'Measure, learn, scale',
    text: 'Monthly business reviews show what worked. We double down on proven levers and expand into new products, channels and marketplaces.',
    outputs: ['Monthly business review', 'Test & learn roadmap', 'Expansion opportunities'],
    icon: 'chart',
  },
]
