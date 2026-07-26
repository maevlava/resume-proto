import { API_BASE_URL } from "../constants";
import { useMemo } from "react";

export function useStore() {
    const store = useMemo(() => {
        return {
            getResumeByID,
            getResumes,
        }
    }, [])

    return { store }
}
async function getResumeByID(uuid: string) {
    console.log("Static base URL: ", API_BASE_URL)
    const response = await fetch(`${API_BASE_URL}/resume/${uuid}`, {
        method: "GET",
        credentials: "include",
    })
    console.log("Resume By ID  Response: ", response)
    if (!response.ok) throw new Error("Failed to fetch resume")
    return response.json()
}
async function getResumes() {
    const response = await fetch(`${API_BASE_URL}/auth/me/resumes`, {
        method: "GET",
        credentials: "include",
    })
    if (!response.ok) throw new Error("Failed to fetch resumes")
    return response.json()
}
