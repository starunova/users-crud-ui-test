export interface User {
    name: string;
    profession?: string;
    dateOfBirth?: string;
    gender?: 'male' | 'female' | 'other';
}