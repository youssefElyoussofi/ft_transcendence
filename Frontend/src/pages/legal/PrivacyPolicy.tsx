import Navbar from "../../shared_components/layouts/Navbar";
import Footer from "../../shared_components/layouts/Footer";

export default function PrivacyPolicy() {
    return (
        <div>
            <Navbar></Navbar>
            <div className="min-h-screen bg-slate-50 py-12 px-6">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
                </div>
                <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm">
                    <div className="text-sm text-slate-600 leading-relaxed space-y-6">
                        <p> RedDrop is a blood donation booking service operated in Morocco. This policy explains exactly what we collect about you, why, who can see it, and how long we keep it. It is written under Law 09-08 of 18 February 2009 on the protection of individuals with regard to the processing of personal data, and under the decisions of the Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP).</p>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 mb-2">1. Who is responsible for your data</h2><p>
                                The data controller is the RedDrop team, together with the transfusion center you choose to book at. Processing of health data is declared to the CNDP as required by Law 09-08. Any question about your data can be sent to the contact address at the end of this policy.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-slate-900 mb-2">2. What we collect</h2>
                            <p className="mb-3">We collect only what a transfusion center needs to receive you safely:</p>
                            <ul className="space-y-3">
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span><strong className="font-medium text-slate-700">Identity and contact details:</strong> your full name, e-mail address, phone number, city and date of birth. Your date of birth is required because donors must be between 18 and 65 years old.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span><strong className="font-medium text-slate-700">Health data:</strong> your blood type, and the answers you give to the eligibility questionnaire — your declared weight, and whether you have had a recent tattoo or piercing, a current illness or fever, a pregnancy or recent childbirth, certain medications, or surgery in the last six months.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span><strong className="font-medium text-slate-700">Donation history:</strong> the date of each donation a center has confirmed, how many donations you have made, and the date from which you may donate again.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span><strong className="font-medium text-slate-700">Account and booking data:</strong> your appointments, their status, the badges you have unlocked, your language preference, and — if you turn it on — your two-step verification settings.</span>
                                </li>
                            </ul>
                            <p className="mt-3 text-slate-400">
                                Health data is sensitive data under Article 1 of Law 09-08. We ask for it only because donating blood is a medical act, and we ask for the minimum needed to decide whether a donation is safe.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-slate-900 mb-2">3. Why we use it</h2>
                            <p className="mb-3">Each piece of data has one purpose:</p>
                            <ul className="space-y-3">
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Your identity and contact details let a center recognise you when you arrive and reach you if an appointment changes.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Your questionnaire answers and date of birth are used once, at booking time, to decide whether you may donate. They are kept with the appointment so the center has a record of what you declared.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Your donation history is what enforces the mandatory 90-day waiting period between two donations, and what tells you when you may give again.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Your blood type lets a center plan its stock.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>We never use your data for advertising, we never sell it, and we never share it with anyone outside the process described here.</span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-slate-900 mb-2">4. Who can see it</h2>
                            <p className="mb-3">Access is restricted by role, and the restriction is enforced by the server, not merely hidden in the interface:</p>
                            <ul className="space-y-3">
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>You can see all of your own data at any time from your profile and your appointments page.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Staff of a transfusion center can see the donors who have an appointment at that center, and only at that center. A staff member of the Rabat center cannot see a donor booked in Casablanca.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Administrators can see accounts and aggregate figures in order to run the service.</span>
                                </li>
                                <li className="flex  gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 shrink-0"></span>
                                    <span>Nobody else. Your data is not transferred outside Morocco, is not shared with insurers or employers, and is not used to build any profile beyond what is described above.</span>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
}