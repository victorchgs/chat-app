export function getRoomId(firstUserId: string, secondUserId: string) {
  const sortedIds = [firstUserId, secondUserId].sort()
  const roomId = sortedIds.join('_')

  return roomId
}
