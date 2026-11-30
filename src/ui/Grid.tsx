'use client'

import './init'
import {
  Col as CgCol,
  Container as CgContainer,
  Row as CgRow,
} from '@vitus-labs/coolgrid'

// coolgrid primitives re-exported from a client boundary so server
// components can lay out sections with plain, serializable props.
export const Container = CgContainer
export const Row = CgRow
export const Col = CgCol
