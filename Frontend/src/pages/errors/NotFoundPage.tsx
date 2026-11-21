// import Card from "../../components/base/Card";
import { Link } from "react-router-dom";
import Button from "../../shared_components/base/Button";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center bg-slate-100">
                <div className="w-full p-2 md:p-12 lg:px-16 text-center">
                        <h1 className="text-9xl font-bold text-brand-500">404</h1>

                        <h2 className="text-3xl font-bold text-slate-900">Page not found</h2>
                        <p className="text-slate-500 mt-5">The page you were looking for does not exist, or has moved.</p>

                        <Link to="/"><Button version="primary" className="mt-10 mx-auto">Back to RedDrop</Button></Link>
                </div>
        </div>
    );
}
