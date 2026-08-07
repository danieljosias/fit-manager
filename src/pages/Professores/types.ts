export interface Teacher{
    id: string;
    name: string;
    emaiil: string;
    phone: string;
    cpf: string;
    cref: string;
    specialities: string[];
    status: 'active' | 'inactive';
    createdAt: Date;
}