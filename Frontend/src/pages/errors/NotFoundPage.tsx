// import Card from "../../components/base/Card";
import { Link } from "react-router-dom";
import Button from "../../shared_components/base/Button";
import { useTranslation } from "react-i18next";

export default function NotFound() {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen flex items-center bg-slate-100">
                <div className="w-full p-2 md:p-12 lg:px-16 text-center">
                        <h1 className="text-9xl font-bold text-brand-500">404</h1>

                        <h2 className="text-3xl font-bold text-slate-900">{t('notFound.title')}</h2>
                        <p className="text-slate-500 mt-5">{t('notFound.text')}</p>

                        <Link to="/"><Button version="primary" className="mt-10 mx-auto">{t('notFound.goHome')}</Button></Link>
                </div>
        </div>
    );
}
