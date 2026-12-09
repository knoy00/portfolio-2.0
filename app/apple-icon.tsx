import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="0" fill="#09090b"/><g fill="none" stroke="#fff" stroke-width="2.8"><path d="M8 10v12"/><path d="M14.2 10 8.6 16.4"/><path d="M10.4 14.4 14.6 22"/><path d="M17.4 10 21 16 24.6 10"/><path d="M21 16v6"/></g></svg>`

export default function AppleIcon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" width={180} height={180} src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} />,
    size,
  )
}
