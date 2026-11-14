import type React from "react";

interface TableProps extends React.TableHTMLAttributes<HTMLDivElement> {
    headers: string[]
    children: React.ReactNode;
}
export default function Table({ headers, children }: TableProps) {
    return (
        <div className="rounded-2xl overflow-hidden border border-slate-200 mt-5 overflow-x-auto" >
            <table className='w-full'>
                <thead >
                    <tr className='bg-slate-100'>
                        {
                            headers.map((item) => (
                                <td className='py-4 px-6 text-slate-500 text-sm font-bold'>{item}</td>
                            ))
                        }
                    </tr>
                </thead>
                <tbody>
                    {children}
                </tbody>
            </table>
        </div >
    )
}