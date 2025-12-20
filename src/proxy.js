import { NextResponse } from 'next/server'


// This function can be marked `async` if using `await` inside
export async function proxy(request) {
    const {pathname} = await request.nextUrl;
    if(!pathname.startsWith('/api/feedback'))
    {
      return Response.json({
        status: 404
      })
    }
  return NextResponse.next()
}

export const config = {
  matcher: '/api/:path*',
}