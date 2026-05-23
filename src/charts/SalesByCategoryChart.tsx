import {
    Chart as ChartJS,
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { PolarArea } from "react-chartjs-2";

ChartJS.register(
    RadialLinearScale,
    ArcElement,
    Tooltip,
    Legend
);

type Props = {
    data: {
        category: string;
        total: number;
    }[];
};

export default function SalesByCategoryChart({ data }: Props) {

    const chartData = {
        labels: data.map((x) => x.category),
        datasets: [
            {
                label: "Ventas por categoría",
                data: data.map((x) => x.total),
                backgroundColor: [
                    "rgba(14, 165, 233, 0.6)",
                    "rgba(34, 197, 94, 0.6)",
                    "rgba(249, 115, 22, 0.6)",
                    "rgba(168, 85, 247, 0.6)",
                    "rgba(239, 68, 68, 0.6)",
                ],
                borderColor: "#ffffff",
                borderWidth: 2,
            },
        ],
    };

    return <PolarArea data={chartData} />;
}