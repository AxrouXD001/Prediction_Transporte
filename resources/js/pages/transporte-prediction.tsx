import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import TransportePrediction from '@/components/transporte-prediction';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Predicción de Transporte',
        href: '#',
    },
];

export default function TransportePredictionPage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Predicción de Transporte" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <TransportePrediction />
            </div>
        </AppLayout>
    );
}
