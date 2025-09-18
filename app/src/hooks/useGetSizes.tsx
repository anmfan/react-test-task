import {useEffect, useState} from "react";
import {getSizes} from "../services/api.ts";

export interface ISizes {
    id: number;
    label: string;
    number: number
}

const useGetSizes = () => {
    const [sizes, setSizes] = useState<ISizes[]>([])
    const [error, setError] = useState<string>("")

    useEffect(() => {
        (async function getData() {
            try {
                const data = await getSizes()
                setSizes(data)
            } catch (err) {
                setError(err as string)
            }
        }())
    }, []);

    return { sizes, error }
};

export default useGetSizes;