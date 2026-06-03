"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
    useEffect(() => {
        redirect("/cv-list");
    }, []);

    return null;
}
