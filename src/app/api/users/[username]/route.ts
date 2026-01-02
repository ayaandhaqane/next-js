import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{
    username: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  const { username } = await params;
  return NextResponse.json({
    username,
  });
}

