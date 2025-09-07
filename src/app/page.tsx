import styles from './styles/ok.module.scss';

export default function Page() {
    return (
        <main className="min-h-dvh flex items-center justify-center bg-neutral-100 p-6">
            <div
                className={[
                    'w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border',
                    styles.okCard, // borde con SCSS (dashed + accent)
                ].join(' ')}
            >
                <h1 className="text-2xl font-bold mb-2">✅ Todo OK</h1>
                <p className="text-sm text-neutral-600 mb-4">
                    Tailwind y SCSS están funcionando correctamente en Next.js +
                    TypeScript.
                </p>

                <div className="grid grid-cols-2 gap-y-1 text-sm">
                    <span className="text-neutral-500">Framework:</span>
                    <span>Next.js (App Router)</span>
                    <span className="text-neutral-500">Estilos:</span>
                    <span>Tailwind + SCSS Modules</span>
                    <span className="text-neutral-500">Gestor:</span>
                    <span>Yarn 4.9.4 (node_modules activo)</span>
                </div>

                <div className="mt-4">
                    <span className={styles.badge}>Build listo</span>
                </div>
            </div>
        </main>
    );
}
