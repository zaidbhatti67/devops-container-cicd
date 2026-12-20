// @vitest-environment jsdom

import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

afterEach(() => {
  cleanup()
})

describe('Deployment Dashboard', () => {
  it('displays the dashboard heading', () => {
    render(<App />)
    expect(screen.getByText('Deployment Dashboard')).toBeInTheDocument()
  })

  it('displays all three services', () => {
    render(<App />)
    expect(screen.getByText('Apache Server')).toBeInTheDocument()
    expect(screen.getByText('Nginx Server')).toBeInTheDocument()
    expect(screen.getByText('React Frontend')).toBeInTheDocument()
  })

  it('displays the correct service ports', () => {
    render(<App />)
    expect(screen.getByText('Port: 8081')).toBeInTheDocument()
    expect(screen.getByText('Port: 8082')).toBeInTheDocument()
    expect(screen.getByText('Port: 5173')).toBeInTheDocument()
  })
})
