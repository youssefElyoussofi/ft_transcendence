import type React from "react";
import { useTranslation } from "react-i18next";

interface TableProps {
  headers: string[];
  children: React.ReactNode;
  empty?: string;
  isEmpty?: boolean;
}

export default function Table({
  headers,
  children,
  empty = "Nothing here yet.",
  isEmpty = false,
}: TableProps) {
  const { t } = useTranslation();
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 mt-5 overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-100">
            {headers.map((item) => (
              <th key={item} scope="col" className="py-4 px-6 text-start text-slate-500 text-sm font-bold">
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr>
              <td colSpan={headers.length} className="py-10 text-center text-slate-400 text-sm">
                {empty ?? t('common.noData')}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
}