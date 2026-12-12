import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

const chart = { setOption: vi.fn(), resize: vi.fn(), dispose: vi.fn() }
const init = vi.fn(() => chart)
const use = vi.fn()
vi.mock('echarts/core', () => ({ init, use, graphic: { LinearGradient: class {} } }))
vi.mock('echarts/charts', () => ({ LineChart: 'LineChart' }))
vi.mock('echarts/components', () => ({ GridComponent: 'Grid', TooltipComponent: 'Tooltip' }))
vi.mock('echarts/renderers', () => ({ SVGRenderer: 'SVG' }))

let roCallback: (() => void) | null = null
const disconnect = vi.fn()
class RO { constructor(cb: () => void) { roCallback = cb } observe() {} disconnect() { disconnect() } }

describe('LeadsChart', () => {
  afterEach(() => vi.clearAllMocks())

  it('registers only the parts it uses, resizes with its box and disposes on unmount', async () => {
    vi.stubGlobal('ResizeObserver', RO)
    const { default: LeadsChart } = await import('~/components/LeadsChart.vue')
    const daily = [{ date: '2026-12-01', count: 2 }, { date: '2026-12-02', count: 5 }]
    const w = mount(LeadsChart, { props: { daily } })

    expect(use).toHaveBeenCalledWith(['LineChart', 'Grid', 'Tooltip', 'SVG'])
    await w.vm.$nextTick()
    expect(init).toHaveBeenCalledTimes(1)
    expect(init).toHaveBeenCalledWith(expect.any(HTMLElement), null, { renderer: 'svg' })
    const opt = chart.setOption.mock.calls[0]![0] as { series: { data: number[]; lineStyle: { color: string } }[] }
    expect(opt.series[0]!.data).toEqual([2, 5])
    expect(opt.series[0]!.lineStyle.color).toBe('#23964A')
    expect(w.attributes('aria-label')).toBe('Leads per day, last 2 days: 7 in total, at most 5 on one day.')

    roCallback!()
    expect(chart.resize).toHaveBeenCalled()

    w.unmount()
    expect(disconnect).toHaveBeenCalled()
    expect(chart.dispose).toHaveBeenCalled()
  })

  it('shows "No leads yet" instead of a flat line when every count is zero', async () => {
    vi.stubGlobal('ResizeObserver', RO)
    const { default: LeadsChart } = await import('~/components/LeadsChart.vue')
    const w = mount(LeadsChart, { props: { daily: [{ date: '2026-12-01', count: 0 }, { date: '2026-12-02', count: 0 }] } })
    expect(w.text()).toContain('No leads yet')
    expect(init).not.toHaveBeenCalled()
    w.unmount()
  })
})
