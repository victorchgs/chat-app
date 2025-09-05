import { getDocs, query, where } from '@firebase/firestore'

import { usersRef } from '@/firebaseConfig'

export type DbUser = {
  username: string
  profileUrl: string
  userId: string
}

type GetUsersProps = {
  currentUserUid: string
}

export async function getUsers({
  currentUserUid,
}: GetUsersProps): Promise<DbUser[]> {
  const q = query(usersRef, where('userId', '!=', currentUserUid))

  const querySnapshot = await getDocs(q)

  return querySnapshot.docs.map((doc) => doc.data() as DbUser)
}
