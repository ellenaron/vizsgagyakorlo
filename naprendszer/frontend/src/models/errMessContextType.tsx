import { type Dispatch, type SetStateAction } from 'react';

export interface ErrMessContextType {
    errMess: string | null;
    setErrMess: Dispatch<SetStateAction<string | null>>;
}