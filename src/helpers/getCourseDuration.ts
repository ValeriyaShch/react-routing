export const getCourseDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const formattedHrs = hours < 10 ? `0${hours}` : hours.toString();
    const formattedMins = mins < 10 ? `0${mins}` : mins.toString();

    const hourText = hours === 1 ? "hour" : "hours";

    return `${formattedHrs}:${formattedMins} ${hourText}`;
};

export default getCourseDuration;
