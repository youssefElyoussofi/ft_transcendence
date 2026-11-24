import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { api } from "../api";
import { useApi } from "./useApi";

export default function useWorkCenter() {
    const {user} = useAuth()
    const isAdmin = user?.role === 'SYSTEM_ADMIN'
    const [picked, setPicked] = useState<string | null>(null)
    const {data, loading, error, reload} = useApi(
        async () => (
            isAdmin 
            ? {mine: null, all: await api.centers.list()}
            : {mine: await api.centers.mine(), all: []}
        ), [isAdmin]
    )

    const center = (isAdmin 
        ? (data?.all.find(c => c.id === picked) ?? data?.all[0] ?? null)
        : (data?.mine ?? null))

    return { center, centers: data?.all ?? [], isAdmin, pick: setPicked, loading, error, reload }
}