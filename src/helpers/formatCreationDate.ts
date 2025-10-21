export const formatCreationDate = (dateString: string): string => {
    const [month, day, year] = dateString.split("/");
    return `${month}.${day}.${year}`;
};

export default formatCreationDate;
