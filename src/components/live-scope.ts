'use client'

import * as connector from '@vitus-labs/connector-styler'
import { init, Provider as CoreProvider } from '@vitus-labs/core'
import { Col, Container, Row, theme as gridTheme } from '@vitus-labs/coolgrid'
import { attrs } from '@vitus-labs/attrs'
import { Element, List, Overlay, Text } from '@vitus-labs/elements'
import * as hooks from '@vitus-labs/hooks'
import { kinetic, useTransitionState } from '@vitus-labs/kinetic'
import * as presets from '@vitus-labs/kinetic-presets'
import { rocketstyle } from '@vitus-labs/rocketstyle'
import { Provider as UnistyleProvider } from '@vitus-labs/unistyle'
import { createGlobalStyle, css, keyframes, styled, ThemeProvider, useTheme } from '@vitus-labs/styler'
import React from 'react'

// Live examples run the real libraries. init() is idempotent for the same
// connector, so it's safe next to the app-level bootstrap.
init({ ...connector, component: 'div', textComponent: 'span' })

/** Everything a `<LiveCode>` snippet can reference without importing. */
export const liveScope = {
  React,
  ...hooks,
  // styler
  styled,
  css,
  keyframes,
  createGlobalStyle,
  ThemeProvider,
  useTheme,
  // core / attrs / rocketstyle
  init,
  CoreProvider,
  // responsive values (breakpoint objects/arrays) need unistyle's Provider
  UnistyleProvider,
  attrs,
  rocketstyle,
  // elements
  Element,
  Text,
  List,
  Overlay,
  // coolgrid
  Container,
  Row,
  Col,
  gridTheme,
  // kinetic
  kinetic,
  useTransitionState,
  presets,
}
