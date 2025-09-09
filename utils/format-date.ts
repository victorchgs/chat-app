export const formatDate = (date: Date) => {
  let day = date.getDate()
  let monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
  let month = monthNames[date.getMonth()]

  let formattedDate = day + ' ' + month

  return formattedDate

}