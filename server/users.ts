'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/db/drizzle';
import { User, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function getUsers() {
  try {
    const allUsers = await db.select().from(users);
    return allUsers;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function createUser(
  user: Omit<User, 'id' | 'createdAt' | 'updateAt'>,
) {
  try {
    await db.insert(users).values(user);
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    return { error: 'Failed to create users' };
  }
}

export async function updateUser(user: Omit<User, 'createdAt' | 'updateAt'>) {
  try {
    await db.update(users).set(user).where(eq(users.id, user.id));
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    return { error: 'Failed to update users' };
  }
}

export async function deleteUser(id: string) {
  try {
    await db.delete(users).where(eq(users.id, id));
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    return { error: 'Failed to delete users' };
  }
}
