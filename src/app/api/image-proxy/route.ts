
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return new NextResponse('Image URL is required', { status: 400 });
  }

  // Basic validation to prevent open redirect vulnerabilities
  if (!imageUrl.startsWith('https://picsum.photos') && !imageUrl.startsWith('/')) {
      return new NextResponse('Invalid image URL domain', { status: 400 });
  }

  try {
    const response = await fetch(imageUrl, {
        headers: {
            'User-Agent': 'TrackVision-Image-Proxy/1.0'
        }
    });
    
    if (!response.ok) {
      return new NextResponse(await response.text(), { status: response.status });
    }

    const imageBlob = await response.blob();
    const headers = new Headers();
    headers.set('Content-Type', imageBlob.type);
    headers.set('Cache-Control', 'public, max-age=86400, immutable'); // Cache for 1 day

    return new NextResponse(imageBlob, {
      status: 200,
      statusText: 'OK',
      headers,
    });
  } catch (error) {
    console.error('Image proxy error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
