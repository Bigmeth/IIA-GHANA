import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Let all requests through — auth is handled client-side in the layout
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
