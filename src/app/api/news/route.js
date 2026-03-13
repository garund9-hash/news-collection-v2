import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json({ error: 'Naver API keys are not configured' }, { status: 500 });
  }

  let searchQuery = query;
  let sort = 'sim'; // default is similarity

  if (query === '오늘') {
    searchQuery = '오늘 주요 뉴스';
    sort = 'date';
  } else if (query === '이번 주') {
    searchQuery = '이번 주 주요 뉴스';
    sort = 'date'; // naive approach since API doesn't have a week filter
  }

  try {
    const naverApiUrl = `https://openapi.naver.com/v1/search/news.json?query=${encodeURIComponent(searchQuery)}&display=20&sort=${sort}`;
    
    const response = await fetch(naverApiUrl, {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
      },
      next: { revalidate: 3600 } // cache for 1 hour to prevent hitting limits
    });

    if (!response.ok) {
      throw new Error(`Naver API responded with status ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching Naver news:', error);
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
  }
}
