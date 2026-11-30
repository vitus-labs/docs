// Source of each demo's component, as shown beside the live island.
// Highlighted at build time (server) and passed to the island as HTML.
// Keep in sync with the component definitions in StylerDemo.tsx /
// RocketstyleDemo.tsx (brand-token theming helpers omitted for brevity).

export const DEMO_SOURCES: Record<string, string> = {
  styler: `import { styled } from '@vitus-labs/styler'

const Swatch = styled('div')\`
  width: 100%;
  height: 168px;
  border-radius: \${({ $radius }) => $radius}px;
  background: \${({ $hue }) => $hue};
  transition: border-radius 0.3s, background-color 0.3s;
\``,
  rocketstyle: `const Badge = rocketstyle()({ name: 'Badge', component: Element })
  .attrs({ tag: 'span' })
  .theme({ fontFamily: mono, borderRadius: 999, borderWidth: 1 })
  .states((t, mode) => ({
    info:    { backgroundColor: mode('#2f4dff', '#7aa2ff') },
    success: { backgroundColor: mode('#5e7f0c', '#c8ff3a') },
    danger:  { backgroundColor: mode('#d93a14', '#ff7a59') },
  }))
  .sizes({
    sm: { fontSize: 11, paddingX: 10, paddingY: 6 },
    md: { fontSize: 13, paddingX: 14, paddingY: 8 },
    lg: { fontSize: 16, paddingX: 20, paddingY: 11 },
  })
  // transform dimension: derives from the theme so far
  .modifiers(() => ({
    soft: (t) => ({ color: t.backgroundColor, backgroundColor: tint(t) }),
    outline: (t) => ({ color: t.backgroundColor, borderColor: t.backgroundColor,
                       backgroundColor: 'transparent' }),
  }))
  .styles(themeToCss)`,
  kinetic: `import { kinetic, fade, scaleIn, slideLeft, slideUp } from '@vitus-labs/kinetic'

// Tile / Stack / Body: plain styled() components (styling omitted)
const Card  = kinetic(Tile).preset(slideUp)
const List  = kinetic(Stack).preset(slideUp).stagger({ interval: 70 })
const Panel = kinetic('div').collapse({ transition: 'height 320ms ease' })

<Card show={show} onEnter={log} onAfterEnter={log}
      onLeave={log} onAfterLeave={log}>…</Card>`,
  hooks: `import {
  useColorScheme, useCopyToClipboard, useDebouncedValue,
  useElementSize, useLocalStorage, useMediaQuery, useOnlineStatus,
  usePageVisibility, useReducedMotion, useWindowScroll,
} from '@vitus-labs/hooks'

const scheme  = useColorScheme()
const reduced = useReducedMotion()
const wide    = useMediaQuery('(min-width: 1000px)')
const visible = usePageVisibility()
const online  = useOnlineStatus()
const { y }   = useWindowScroll()
const debounced = useDebouncedValue(query, 400)
const [clicks, setClicks, remove] = useLocalStorage('vl-demo-clicks', 0)
const [boxRef, size] = useElementSize()
const [copied, copy] = useCopyToClipboard()`,
  elements: `import { Element } from '@vitus-labs/elements'

<Element
  tag={tag}            // 'div' | 'a' | 'button'
  block
  direction={direction}
  alignX={alignX}
  alignY="center"
  gap={12}
  beforeContent={<span>◆</span>}
  afterContent={<span>→</span>}
  css={look}
>
  Deploy
</Element>`,
  coolgrid: `import { Col, Container, Row } from '@vitus-labs/coolgrid'

// theme: { breakpoints, grid: { columns: 12 } } via Provider
<Container columns={columns} gap={gap}>
  <Row>
    <Col size={size}>…</Col>
    <Col size={columns - size}>…</Col>
  </Row>
  <Row>
    <Col>auto</Col>
    <Col>auto</Col>
    <Col>auto</Col>
  </Row>
</Container>`,
}
