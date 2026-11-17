import {useCallback, useEffect, useState} from 'react'
import type {ApiError} from '../api'


interface State<T> {
    data: T | null;
    loading: boolean;
    error: ApiError | null
}

export function useApi<T>(load: ()=>Promise<T>, deps: unknown[] = []) {
    const [state, setState] = useState<State<T>>({data: null, loading: true, error: null})
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        let current = true
        load()
            .then(data=>{if(current) setState({data, loading: false, error: null})})
            .catch((error: ApiError) => {if(current) setState(s=>({...s, loading: false, error}))})
        return ()=> {current = false}
            // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [...deps, attempt])


    //reload is used to force reload for example : Retry after an error: the network failed. Nothing changed in deps, but trying again might work.
    const reload = useCallback(() => {

        setState(s => ({...s, loading: s.data === null, error: null}))
        setAttempt(n => n + 1)
    }, [])

    return {...state, reload}
}

