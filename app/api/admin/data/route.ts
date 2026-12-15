import { NextResponse } from 'next/server';
import { readDatabaseAsync, writeDatabaseAsync, getInitialSeedData, SiteDatabase } from '@/lib/db';
import { isAuthorizedAdmin } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const collection = searchParams.get('collection') as keyof SiteDatabase | null;
    const db = await readDatabaseAsync();

    if (collection && db[collection] !== undefined) {
      return NextResponse.json({ success: true, data: db[collection] });
    }

    // Return entire database (sanitize admin passwordHash & salt)
    const sanitized = {
      ...db,
      admin: {
        username: db.admin.username,
      },
    };

    return NextResponse.json({ success: true, data: sanitized });
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    // Strict admin authorization check
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required to modify data.' }, { status: 401 });
    }

    const body = await request.json();
    const { collection, item } = body;

    if (!collection || !item) {
      return NextResponse.json({ error: 'Collection name and item data are required' }, { status: 400 });
    }

    const db = await readDatabaseAsync();
    const target = db[collection as keyof SiteDatabase];

    if (!Array.isArray(target)) {
      return NextResponse.json({ error: `Collection '${collection}' is not an array or does not exist` }, { status: 400 });
    }

    // Auto-generate ID if missing
    if (!item.id) {
      item.id = `${collection}-${Date.now()}`;
    }

    (target as any[]).unshift(item);
    await writeDatabaseAsync(db);

    return NextResponse.json({ success: true, item, data: db });
  } catch (error) {
    console.error('Error adding item:', error);
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    // Strict admin authorization check
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const body = await request.json();
    const { collection, id, item, singleData } = body;

    const db = await readDatabaseAsync();

    // Handle single object update (e.g., companySocials, heroContent)
    if (collection === 'companySocials' && singleData) {
      db.companySocials = { ...db.companySocials, ...singleData };
      await writeDatabaseAsync(db);
      return NextResponse.json({ success: true, data: db.companySocials });
    }

    if (collection === 'heroContent' && singleData) {
      db.heroContent = { ...db.heroContent, ...singleData };
      await writeDatabaseAsync(db);
      return NextResponse.json({ success: true, data: db.heroContent });
    }

    if (!collection || !id || !item) {
      return NextResponse.json({ error: 'Collection, item ID, and updated item data are required' }, { status: 400 });
    }

    const target = db[collection as keyof SiteDatabase];
    if (!Array.isArray(target)) {
      return NextResponse.json({ error: `Collection '${collection}' is not an array` }, { status: 400 });
    }

    const index = (target as any[]).findIndex(
      (x) =>
        String(x.id) === String(id) ||
        String(x.name) === String(id) ||
        String(x.step) === String(id) ||
        String(x.q) === String(id) ||
        String(x.title) === String(id) ||
        String(x.email) === String(id)
    );
    if (index === -1) {
      return NextResponse.json({ error: `Item with id '${id}' not found in '${collection}'` }, { status: 404 });
    }

    (target as any[])[index] = { ...(target as any[])[index], ...item };
    await writeDatabaseAsync(db);

    return NextResponse.json({ success: true, item: (target as any[])[index], data: db });
  } catch (error) {
    console.error('Error updating item:', error);
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    // Strict admin authorization check
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const collection = searchParams.get('collection') as keyof SiteDatabase;
    const id = searchParams.get('id');

    if (!collection || !id) {
      return NextResponse.json({ error: 'Collection and id parameters required' }, { status: 400 });
    }

    const db = await readDatabaseAsync();
    const target = db[collection];

    if (!Array.isArray(target)) {
      return NextResponse.json({ error: `Collection '${collection}' is not an array` }, { status: 400 });
    }

    const initialLength = (target as any[]).length;
    (db[collection] as any[]) = (target as any[]).filter(
      (x) =>
        String(x.id) !== String(id) &&
        String(x.name) !== String(id) &&
        String(x.step) !== String(id) &&
        String(x.q) !== String(id) &&
        String(x.title) !== String(id) &&
        String(x.email) !== String(id)
    );

    if ((db[collection] as any[]).length === initialLength) {
      return NextResponse.json({ error: `Item with id '${id}' not found` }, { status: 404 });
    }

    await writeDatabaseAsync(db);
    return NextResponse.json({ success: true, message: 'Deleted successfully', data: db });
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    // Strict admin authorization check
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized. Admin credentials required.' }, { status: 401 });
    }

    const body = await request.json();
    const { action, collection, items } = body;

    // Reset to default seed
    if (action === 'reset-seed') {
      const seed = getInitialSeedData();
      await writeDatabaseAsync(seed);
      return NextResponse.json({ success: true, message: 'Database reset to default seed', data: seed });
    }

    // Replace entire array in collection
    if (action === 'replace-collection' && collection && Array.isArray(items)) {
      const db = await readDatabaseAsync();
      (db[collection as keyof SiteDatabase] as any) = items;
      await writeDatabaseAsync(db);
      return NextResponse.json({ success: true, data: db });
    }

    return NextResponse.json({ error: 'Invalid PATCH action' }, { status: 400 });
  } catch (error) {
    console.error('Error in PATCH:', error);
    return NextResponse.json({ error: 'Operation failed' }, { status: 500 });
  }
}
