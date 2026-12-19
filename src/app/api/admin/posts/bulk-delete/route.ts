import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getSessionFromRequest } from '@/lib/auth/session';

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  let ids: string[];
  try {
    const body = await req.json();
    ids = body.ids;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ error: 'No IDs provided' }, { status: 400 });
  }

  if (ids.length > 500) {
    return NextResponse.json({ error: 'Max 500 posts per bulk delete' }, { status: 400 });
  }

  const { count } = await prisma.post.deleteMany({ where: { id: { in: ids } } });

  await prisma.adminActivityLog.create({
    data: {
      adminId: session.adminId,
      action: 'BULK_DELETE_POSTS',
      details: `Bulk deleted ${count} posts`,
    },
  });

  return NextResponse.json({ deleted: count });
}
