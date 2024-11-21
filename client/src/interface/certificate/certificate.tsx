export type Certificate = {
    id: number,
    receivedDate: string,
    // expirationDate: string,
    type: string,
    value:string,
    level: { number: string }[] // Mảng chứa các đối tượng với trường `number`
};
