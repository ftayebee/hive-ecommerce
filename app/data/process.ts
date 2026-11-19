/** Hive's five-phase growth lifecycle (repeats every quarter). */
export const processSteps: { n: string; title: string; verb: string; text: string; outputs: string[] }[] = [
  { n: '01', title: 'Discover', verb: 'we listen', text: 'We audit accounts, catalog, advertising, unit economics and competitors to find what is holding growth back.', outputs: ['Account & ads audit', 'Unit economics review', 'Opportunity map'] },
  { n: '02', title: 'Strategize', verb: 'we decide', text: 'Findings become a 90-day plan with owners, budgets and targets, agreed with you before any work starts.', outputs: ['90-day growth plan', 'KPI targets', 'Communication cadence'] },
  { n: '03', title: 'Execute', verb: 'we build', text: 'Advertising, listings, creative and operations specialists ship the plan together, logging every change.', outputs: ['Campaign & listing changes', 'Creative production', 'Weekly action log'] },
  { n: '04', title: 'Optimize', verb: 'we tune', text: 'Weekly loops on TACoS, conversion, rank and inventory. Cut what doesn’t work, double down on what does.', outputs: ['Test & learn log', 'Live dashboard', 'Monthly business review'] },
  { n: '05', title: 'Scale', verb: 'we grow', text: 'Proven levers expand into new products, marketplaces and countries, and the cycle starts again.', outputs: ['New products & channels', 'Expansion routes', 'Next-quarter plan'] },
]
