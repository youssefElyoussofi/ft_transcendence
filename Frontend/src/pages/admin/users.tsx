import Card from "../../shared_components/base/Card";
import Button from "../../shared_components/base/Button";
import Table from "../../shared_components/base/Table";
import SideNav from "../../shared_components/layouts/SideNav";

export default function UsersBoard() {
    return (
        <SideNav>
            <div className="min-h-screen bg-slate-50">
                <div className="md:ml-64 p-8">
                    <div className="flex flex-row justify-between">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">Users and roles</span>
                            <span className="text-sm text-slate-500">Create accounts, change roles, assign staff to a center.</span>
                        </div>
                        <div className="flex items-center">
                            <Button>Add a user</Button>
                        </div>
                    </div>
                    <Card version="default" className="mt-8 p-4 w-full">
                        <span className="text-slate-600 font-bold ml-1">Your City</span>
                        <div className="flex items-center gap-3 w-full">

                            <div className="relative flex-1">
                                <div className="absolute pl-4 flex items-center pointer-events-none h-full">
                                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by name email or city"
                                    className="pl-11 w-full pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-200 transition-all" />
                            </div>
                            <Button version="secondary" v_size="md" className="shrink-0">Search</Button>
                        </div>
                    </Card>
                    <Table headers={["FULL NAME", "ROLE", "DONATIONS", "REGISTRED", "ACTIONS"]}>
                        <tr className="bg-white border-b border-slate-200">
                            <td className='text-xs py-4 px-6'>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center w-10 h-10 bg-slate-50 rounded-full shrink-0">
                                        <span className="font-bold text-slate-700 text-sm">A</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-900 text-sm">Amina El Fassi</span>
                                        <span className="text-slate-400 text-xs">admin@reddrop.ma</span>
                                    </div>
                                </div>
                            </td>
                            <td className='text-sm py-4 px-6'>5</td>
                            <td className='text-sm py-4 px-6'>
                                0
                            </td>
                            <td className='text-sm py-4 px-6 text-slate-400'>
                                Sep 11,2026
                            </td>
                            <td className='text-xs py-4 px-3 flex'>
                                <div className='flex gap-3'>
                                    <Button version="delete" v_size="sm" className='gap-1'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>Edit
                                    </Button>
                                    <Button version="delete" v_size="sm" className='gap-1'>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>Delete
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    </Table>
                </div>

            </div>
        </SideNav>
    )
}