import {ReactElement} from "react";

export interface FeatureModalProps {
    feature: Feature | null;
    isOpen: boolean;
    onClose: () => void;
}

export interface Feature{
    icon: ReactElement,
    title: string,
    description: string,
    details: string,
    benefits: string[],
    useCase:string
}