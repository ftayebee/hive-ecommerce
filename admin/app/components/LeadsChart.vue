<script setup lang="ts">
// Tree-shaken ECharts: core + the line chart, grid and tooltip only, SVG renderer.
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { graphic, init, use, type EChartsType } from 'echarts/core'
import { SVGRenderer } from 'echarts/renderers'
import { computed, onBeforeUnmount, ref, watch } from 'vue'

use([LineChart, GridComponent, TooltipComponent, SVGRenderer])

/** Leads per day (30 days) as a line in the hx palette. Resizes with its box; disposed on unmount. */
const props = defineProps<{ daily: { date: string; count: number }[] }>()

const el = ref<HTMLDivElement | null>(null)
let chart: EChartsType | null = null
let ro: ResizeObserver | null = null

const total = computed(() => props.daily.reduce((n, d) => n + d.count, 0))
const peak = computed(() => props.daily.reduce((m, d) => Math.max(m, d.count), 0))
const label = computed(() => `Leads per day, last ${props.daily.length} days: ${total.value} in total, at most ${peak.value} on one day.`)

const C = { leaf: '#23964A', chloro: '#61CE70', navy: '#13253A', slate: '#5B6560', line: '#E3E6DD' }
const fmtDay = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

function option() {
  return {
    animationDuration: 500,
    textStyle: { fontFamily: '"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif' },
    grid: { left: 8, right: 12, top: 16, bottom: 4, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: C.line,
      textStyle: { color: C.navy, fontSize: 12 },
      axisPointer: { type: 'line', lineStyle: { color: C.line } },
      valueFormatter: (v: unknown) => `${v} lead${v === 1 ? '' : 's'}`,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.daily.map((d) => fmtDay(d.date)),
      axisLine: { lineStyle: { color: C.line } },
      axisTick: { show: false },
      axisLabel: { color: C.slate, fontSize: 11, hideOverlap: true },
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      splitLine: { lineStyle: { color: C.line, type: 'dashed' } },
      axisLabel: { color: C.slate, fontSize: 11 },
    },
    series: [{
      type: 'line',
      name: 'Leads',
      data: props.daily.map((d) => d.count),
      smooth: 0.25,
      symbol: 'circle',
      symbolSize: 5,
      showSymbol: false,
      lineStyle: { color: C.leaf, width: 2.25 },
      itemStyle: { color: C.leaf },
      areaStyle: {
        color: new graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(97, 206, 112, 0.28)' },
          { offset: 1, color: 'rgba(97, 206, 112, 0)' },
        ]),
      },
    }],
  }
}

const empty = computed(() => total.value === 0)

function teardown() {
  ro?.disconnect()
  ro = null
  chart?.dispose()
  chart = null
}

// The chart box only exists while there is data: create / dispose the chart as it comes and goes.
watch(el, (node) => {
  teardown()
  if (!node) return
  chart = init(node, null, { renderer: 'svg' })
  chart.setOption(option())
  ro = new ResizeObserver(() => chart?.resize())
  ro.observe(node)
}, { flush: 'post' })
watch(() => props.daily, () => chart?.setOption(option(), { notMerge: true }), { deep: true })
onBeforeUnmount(teardown)
</script>

<template>
  <div v-if="empty" class="text-slate flex h-56 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-line)] text-sm">
    <p class="text-navy font-medium">No leads yet</p>
    <p class="mt-1">New submissions from the site's forms will show up here by day.</p>
  </div>
  <div v-else role="img" :aria-label="label" class="relative h-56 w-full">
    <div ref="el" class="absolute inset-0" aria-hidden="true" />
  </div>
</template>
