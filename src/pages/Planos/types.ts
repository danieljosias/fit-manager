export interface Plan {
    id: string;
    name: string;
    description: string;
    duration: number;
    price: number;
    students: number;
    color: string;
    benefits: string[];
    active: boolean;
    createdAt: Date;
}