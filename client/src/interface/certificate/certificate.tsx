export type Certificate = {
    id: number,
    receivedDate: string,
    expirationDate: string,
    certificateValue: string,
    level: { number: string }[] // Mảng chứa các đối tượng với trường `number`
};
