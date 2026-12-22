import dynamic from 'next/dynamic'
import type { ComponentType } from 'react'

export type Example = {
  id: string
  /** Component name, and the name of its file in src/examples. */
  file: string
  title: string
  text: string
  /** Product ids (content/products) the example uses. */
  uses: string[]
  Component: ComponentType
}

// One chunk per example. The page shows the source of the very file that runs
// (read at build time), so the code can't drift from the demo.
export const EXAMPLES: Example[] = [
  {
    id: 'button-system',
    file: 'ButtonSystem',
    title: 'A button system',
    text: 'Three states times three sizes, defined once. Each look is a plain object and both props are typed.',
    uses: ['rocketstyle', 'elements', 'unistyle'],
    Component: dynamic(() => import('./ButtonSystem').then((m) => m.ButtonSystem)),
  },
  {
    id: 'light-dark',
    file: 'LightDark',
    title: 'Light, dark and inverted',
    text: 'Each colour names its light and dark value. One config line flips a whole component to the opposite mode.',
    uses: ['rocketstyle', 'elements', 'unistyle'],
    Component: dynamic(() => import('./LightDark').then((m) => m.LightDark)),
  },
  {
    id: 'pricing-cards',
    file: 'PricingCards',
    title: 'Pricing cards that reflow',
    text: 'Stacked on a phone, three across from the sm breakpoint. The column size is the only responsive code.',
    uses: ['coolgrid', 'styler'],
    Component: dynamic(() => import('./PricingCards').then((m) => m.PricingCards)),
  },
  {
    id: 'toasts',
    file: 'Toasts',
    title: 'Toasts',
    text: 'Add and remove items from an array. New ones animate in, removed ones animate out before they unmount.',
    uses: ['kinetic', 'styler'],
    Component: dynamic(() => import('./Toasts').then((m) => m.Toasts)),
  },
  {
    id: 'sliding-list',
    file: 'SlidingList',
    title: 'A list that slides',
    text: 'Sort it, shuffle it, finish a task. Rows that stay slide to their new place, and no code here measures them.',
    uses: ['kinetic', 'styler'],
    Component: dynamic(() => import('./SlidingList').then((m) => m.SlidingList)),
  },
  {
    id: 'spring',
    file: 'SpringRace',
    title: 'A spring next to ease-out',
    text: 'spring() returns a duration and a CSS easing. Drag the bounce and race it against ease-out.',
    uses: ['kinetic', 'hooks', 'styler'],
    Component: dynamic(() => import('./SpringRace').then((m) => m.SpringRace)),
  },
  {
    id: 'accordion',
    file: 'Accordion',
    title: 'Accordion',
    text: 'Animates to the real height of its content. Click again half way and it turns around from where it is.',
    uses: ['kinetic', 'styler'],
    Component: dynamic(() => import('./Accordion').then((m) => m.Accordion)),
  },
  {
    id: 'dropdown-menu',
    file: 'DropdownMenu',
    title: 'Dropdown menu',
    text: 'Overlay places it, flips it at the screen edge and closes it on Escape. The example adds the arrow keys.',
    uses: ['elements', 'styler'],
    Component: dynamic(() => import('./DropdownMenu').then((m) => m.DropdownMenu)),
  },
  {
    id: 'modal-dialog',
    file: 'ModalDialog',
    title: 'Modal dialog',
    text: 'Focus moves into the dialog, the page behind stops scrolling, and focus returns to the button on close.',
    uses: ['elements', 'styler'],
    Component: dynamic(() => import('./ModalDialog').then((m) => m.ModalDialog)),
  },
  {
    id: 'live-search',
    file: 'LiveSearch',
    title: 'Search that waits',
    text: 'Filters once you pause typing. The list tells each row whether it is the last one.',
    uses: ['hooks', 'elements', 'styler'],
    Component: dynamic(() => import('./LiveSearch').then((m) => m.LiveSearch)),
  },
  {
    id: 'container-card',
    file: 'ContainerCard',
    title: 'A card that looks at its box',
    text: 'Drag the slider. The card changes its layout when its own box gets narrow, whatever the size of the window.',
    uses: ['styler'],
    Component: dynamic(() => import('./ContainerCard').then((m) => m.ContainerCard)),
  },
  {
    id: 'centred-title',
    file: 'CentredTitle',
    title: 'A title in the real middle',
    text: 'The two sides of this bar have different widths. One prop makes them equal, so the title lands on the line.',
    uses: ['elements', 'styler'],
    Component: dynamic(() => import('./CentredTitle').then((m) => m.CentredTitle)),
  },
  {
    id: 'stepper',
    file: 'Stepper',
    title: 'Controlled or not',
    text: 'One component used twice. The first keeps its own number, the second asks its parent, who allows 1 to 4.',
    uses: ['hooks', 'styler'],
    Component: dynamic(() => import('./Stepper').then((m) => m.Stepper)),
  },
  {
    id: 'outline-everything',
    file: 'OutlineEverything',
    title: 'Outline everything',
    text: 'A global style as a component. Tick the box and every element on the page gets an outline. Untick it and the rule is gone.',
    uses: ['styler'],
    Component: dynamic(() => import('./OutlineEverything').then((m) => m.OutlineEverything)),
  },
]
