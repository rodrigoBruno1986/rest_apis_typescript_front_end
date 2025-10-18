import { Outlet } from 'react-router-dom';

export default function Layouts() {
    return (
        <>
            <header className="bg-slate-800">
                <div className="mx-auto max-w-6xl py-6 md:py-10 px-4">
                    <h1 className="text-2xl md:text-4xl font-extrabold text-white text-center">
                        Admin de productos
                    </h1>
                </div>
            </header>
            <main className="mt-6 md:mt-10 mx-auto max-w-6xl py-6 md:py-10 bg-white p-4 md:p-10">
                <Outlet />
            </main>
        </>
    );
}
