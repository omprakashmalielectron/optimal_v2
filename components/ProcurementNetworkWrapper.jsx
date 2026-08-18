"use client";

import dynamic from "next/dynamic";

const ProcurementNetwork = dynamic(
    () => import("./ProcurementNetwork"),
    {
        ssr: false,
    }
);

export default function ProcurementNetworkWrapper() {
    return <ProcurementNetwork />;
}