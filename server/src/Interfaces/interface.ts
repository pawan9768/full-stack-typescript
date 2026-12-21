interface RegexFilter{
    $regex?:string;
    $options?:string
}


export interface FilterProduct{
    $or?:{
        name?:RegexFilter;
        description?:RegexFilter;
    }[];
}