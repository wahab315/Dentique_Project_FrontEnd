import moment from "moment";

export function createUTCDate(dateString, timeString) {
  return moment
    .utc(new Date(`${dateString} ${timeString}`))
    .format("YYYY-MM-DDTHH:mm");
}
